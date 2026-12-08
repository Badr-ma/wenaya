import { mockHttp } from "./helpers/mock-http.mjs";
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { submitContact } from '@/lib/contact/contact-submit';

process.env.WENAYA_API_URL = 'https://contact.example.test';
const require = createRequire(import.meta.url);
const ts = require('typescript');
const { NextResponse } = require('next/server');
const source = fs.readFileSync(new URL('../src/app/api/contact/route.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const context = { exports: {}, require(name) {
  if (name === 'next/server') return { NextResponse };
  if (name === '@/lib/contact/config') return { CONTACT_BODY_MAX_CHARS: 50000 };
  if (name === '@/lib/contact/contact-submit') return { submitContact };
  throw new Error('Unexpected route dependency: ' + name);
} };
vm.runInNewContext(compiled, context);
const post = context.exports.POST;
const request = body => new Request('http://localhost/api/contact', { method: 'POST', body: JSON.stringify(body) });
const visitor = { firstName: 'Synthetic', lastName: 'Visitor', email: 'synthetic@example.test', message: 'Local mocked contract test; never transmitted.' };

function mockUpstream(t, handler) {
  mockHttp(t, async (input, init) => {
    const url = new URL(String(input));
    assert.equal(url.hostname, 'contact.example.test', 'tests must never call a real backend');
    return handler(url.pathname, init);
  });
}

test('invalid contact input is rejected before any backend call', async t => {
  let calls = 0;
  mockUpstream(t, () => { calls++; throw new Error('Must not fetch'); });
  const response = await post(request({ email: 'invalid' }));
  assert.equal(response.status, 400);
  assert.equal((await response.json()).success, false);
  assert.equal(calls, 0);
});

test('contact route, normalizer and transport preserve the verified request contract', async t => {
  let sent;
  mockUpstream(t, (path, init) => {
    assert.equal(path, '/api/v1/contact-us');
    sent = JSON.parse(init.body);
    return Response.json({ error: false });
  });
  const response = await post(request(visitor));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).success, true);
  assert.deepEqual(sent, { fullname: 'Synthetic Visitor', email: visitor.email, message: visitor.message });
});

test('contact HTTP 200 with a failure envelope never becomes a success screen', async t => {
  mockUpstream(t, () => Response.json({ error: true }));
  const response = await post(request(visitor));
  assert.equal(response.status, 502);
  assert.equal((await response.json()).success, false);
});

test('contact transport failures produce recoverable errors without leaking upstream details', async t => {
  mockUpstream(t, () => { throw new TypeError('private upstream diagnostics'); });
  const response = await post(request(visitor));
  assert.equal(response.status, 502);
  assert.doesNotMatch(await response.text(), /diagnostics|example\.test/);
});

test('corporate request reseeds CSRF once on 419 and keeps company and service fields', async t => {
  let seeds = 0;
  const requests = [];
  mockUpstream(t, (path, init) => {
    if (path === '/sanctum/csrf-cookie') {
      seeds++;
      return new Response(null, { status: 204, headers: [['Set-Cookie', `we_session=synthetic-${seeds}; Path=/; HttpOnly`], ['Set-Cookie', `XSRF-TOKEN=token-${seeds}; Path=/`]] });
    }
    assert.equal(path, '/api/v1/sendBusinessEmail');
    requests.push({ headers: init.headers, body: JSON.parse(init.body) });
    return requests.length === 1 ? Response.json({ message: 'CSRF mismatch' }, { status: 419 }) : new Response(null, { status: 204 });
  });
  const response = await post(request({ ...visitor, source: 'corporate-quote', companyName: 'Synthetic Company', teamSize: 'less-than-50', programmeLevel: 'annual-programme' }));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).success, true);
  assert.equal(seeds, 2);
  assert.equal(requests.length, 2);
  assert.deepEqual(requests[0].body, requests[1].body);
  assert.equal(requests[1].body.businessName, 'Synthetic Company');
  assert.equal(requests[1].body.companySize, '<50');
  assert.equal(requests[1].body.interestedLevel, 'programme-annuel');
  assert.equal(requests[1].headers.get("X-XSRF-TOKEN"), 'token-2');
  assert.match(requests[1].headers.get("Cookie"), /we_session=synthetic-2/);
});
