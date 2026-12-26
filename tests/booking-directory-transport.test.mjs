import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";
import vm from "node:vm";
import { WENAYA_WEBSITE_USER_AGENT } from "@/lib/api/website-user-agent";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const { NextRequest, NextResponse } = require("next/server");

for (const [route, upstream] of [
  ["specialties", "getAllPublicSpecialities"],
  ["professionals", "getCompanyProfessionals"],
]) {
  test(`${route} sends approved identity and company, preserves failures, and recovers on retry`, async () => {
    const source = fs.readFileSync(new URL(`../src/app/api/patient/${route}/route.ts`, import.meta.url), "utf8");
    const compiled = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    const responses = [
      () => Response.json({ error: true }, { status: 403 }),
      () => Response.json({ error: true }, { status: 500 }),
      () => { throw new DOMException("Request timed out", "TimeoutError"); },
      () => new Response("<html>Invalid response</html>"),
      () => Response.json({ unexpected: true }),
      () => Response.json({ data: [{ id: 1 }] }),
    ];
    const dependencies = {
      "next/server": { NextResponse },
      "@/lib/api-base": { getApiBaseUrl: () => "https://directory.example.test" },
      "@/lib/api/website-user-agent": { WENAYA_WEBSITE_USER_AGENT },
    };
    let calls = 0;
    const context = {
      exports: {},
      require: name => dependencies[name],
      AbortController, setTimeout, clearTimeout,
      async fetch(url, options) {
        assert.equal(url, `https://directory.example.test/api/v1/${upstream}`);
        assert.equal(options.headers["User-Agent"], "wenaya-website/1.0 (+https://www.wenaya.com)");
        assert.equal(options.headers.company, "8");
        assert.equal(options.headers.Cookie, undefined);
        assert.equal(options.cache, "no-store");
        assert.ok(options.signal);
        return responses[calls++]();
      },
    };
    vm.runInNewContext(compiled, context);
    const request = new NextRequest(`http://localhost/api/patient/${route}?company=8`);
    for (const status of [403, 500, 502, 502, 502]) {
      const res = await context.exports.GET(request);
      assert.equal(res.status, status);
      assert.equal((await res.json()).error, true);
    }
    const retry = await context.exports.GET(request);
    assert.equal(retry.status, 200);
    assert.deepEqual(await retry.json(), { data: [{ id: 1 }] });
    assert.equal(calls, 6);
  });
}

test("profile writes preserve multipart, company and CSRF through the authorized reseed", async (t) => {
  const { mockHttp } = await import("./helpers/mock-http.mjs");
  const { forwardPatientProfileRequest } = await import("@/lib/patient-profile-proxy");
  process.env.WENAYA_API_URL = "https://profile.example.test";
  const seen = [];
  mockHttp(t, async (url, request) => {
    seen.push(new URL(url).pathname);
    assert.equal(request.headers.get("user-agent"), WENAYA_WEBSITE_USER_AGENT);
    if (seen.length === 2) {
      assert.equal(request.method, "GET");
      const headers = new Headers();
      headers.append("Set-Cookie", "we_session=fresh; Path=/; HttpOnly");
      headers.append("Set-Cookie", "XSRF-TOKEN=new-token; Path=/");
      return new Response(null, { status: 204, headers });
    }
    assert.equal(request.method, "PUT");
    assert.equal(request.headers.get("company"), "8");
    assert.match(request.headers.get("content-type"), /^multipart\/form-data; boundary=/);
    assert.match(request.body, /name="first_name"\r\n\r\nFixture/);
    assert.equal(request.headers.get("cookie"), seen.length === 1 ? "we_session=stale" : "we_session=fresh");
    assert.equal(request.headers.get("x-xsrf-token"), seen.length === 1 ? "stale-token" : "new-token");
    return Response.json({}, { status: seen.length === 1 ? 419 : 200 });
  });
  const result = await forwardPatientProfileRequest({
    method: "PUT", path: "/api/v1/test-profile", companyId: "8",
    cookieHeader: "we_session=stale", xsrfToken: "stale-token",
    body: { first_name: "Fixture" },
  });
  assert.equal(result.status, 200);
  assert.deepEqual(seen, ["/api/v1/test-profile", "/sanctum/csrf-cookie", "/api/v1/test-profile"]);
});
