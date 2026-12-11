import assert from "node:assert/strict";
import { test } from "node:test";
import {
  adminDataKey,
  ApiReadError,
  createBrowserCache,
  isPatientDataKey,
  isPatientResourceKey,
  patientDataKey,
  patientDataPrefix,
  patientSessionKey,
  publicReadPolicy,
  readApiJson,
  retryDelay,
} from "@/lib/browser-data";
import { readPatientProfile } from "@/lib/patient-auth-client";
import { mockHttp } from "./helpers/mock-http.mjs";

globalThis.location = new URL("http://localhost/");

test("private keys isolate identity, company, and authentication generation", () => {
  const path = "/api/patient/profiles/17?company=1";
  const original = patientDataKey(0, 1, "1", path);
  assert.equal(original, patientDataKey(0, "1", "1", path));
  assert.equal(new Set([
    original, patientDataKey(0, 2, "1", path), patientDataKey(0, 1, "2", path),
    patientDataKey(1, 1, "1", path), patientDataKey(0, null, "1", path),
  ]).size, 5);
  assert.ok(original.startsWith(patientDataPrefix(0, 1)));
});

test("booking revalidation matches only private booking-history pages", () => {
  const root = "/api/account/bookings";
  assert.ok(isPatientResourceKey(patientDataKey(3, 9, "1", root + "?kind=groups&page=2"), root));
  for (const path of [root, adminDataKey("editor", root), patientDataKey(3, 9, "1", root + "-archive")]) {
    assert.equal(isPatientResourceKey(path, root), false);
  }
});

test("patient identity rotation cannot read the previous cache entry or erase public reads", () => {
  const cache = createBrowserCache();
  const account = "/api/account/profile";
  const publicKey = "/api/pratiques?locale=fr";
  const adminKey = adminDataKey("editor", "/api/admin/homepage");
  const previous = patientDataKey(0, "patient-a", "1", account);
  cache.set(publicKey, { data: [] });
  cache.set(adminKey, { data: "draft" });
  cache.set(previous, { data: "private" });
  cache.set(patientSessionKey(0), { data: "patient-a" });
  assert.equal(cache.get(patientDataKey(1, "patient-b", "1", account)), undefined);
  assert.equal(cache.get(patientSessionKey(1)), undefined);
  for (const key of cache.keys()) {
    if (key === patientSessionKey(0) || isPatientDataKey(key)) cache.delete(key);
  }
  assert.deepEqual([...cache.keys()], [publicKey, adminKey]);
});

test("retries stop after three transient failures and skip permanent or auth errors", () => {
  for (const status of [0, 408, 429, 500, 503]) {
    assert.deepEqual([1, 2, 3, 4].map((attempt) => retryDelay(new ApiReadError(status), attempt)),
      [1000, 2000, 4000, null]);
  }
  for (const status of [400, 401, 403, 404, 422]) {
    assert.equal(retryDelay(new ApiReadError(status), 1), null);
  }
  assert.equal(publicReadPolicy.refreshInterval, 0);
});

test("browser reads bypass the HTTP cache and distinguish empty data, invalid JSON, and auth errors", async (t) => {
  const responses = [
    Response.json({ data: [] }),
    new Response("not JSON"),
    Response.json({ error: true }, { status: 401 }),
  ];
  mockHttp(t, async (_url, request) => {
    assert.equal(request.cache, "no-store");
    return responses.shift();
  });
  assert.deepEqual(await readApiJson("/api/data"), { data: [] });
  await assert.rejects(readApiJson("/api/data"), SyntaxError);
  await assert.rejects(readApiJson("/api/data"), { status: 401 });
});

test("a profile response for a different patient never becomes cached data", async (t) => {
  mockHttp(t, async () => Response.json({
    success: true,
    type: "success",
    profile: { id: 8, fullName: "Synthetic profile fixture" },
  }));
  await assert.rejects(readPatientProfile(7), { status: 401 });
  await assert.rejects(readPatientProfile(null), { status: 401 });
  assert.equal((await readPatientProfile("8")).id, 8);
});
