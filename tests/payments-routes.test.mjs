import { test } from "node:test";
import assert from "node:assert/strict";
import { POST as checkoutPost } from "@/app/api/payments/checkout/route";
import { POST as purchasePost } from "@/app/api/products/purchase/route";

// Synthetic fixtures only — no live calls, no real origins, no real tokens.
const WENAYA = "https://pay.wenaya.example";
const LEGACY = "https://merchant.test";
const B43 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopq";
const HEX64 = "0123456789abcdef".repeat(4);
const API_BASE = "https://api.test"; // synthetic WENAYA_API_URL (stays private)

function useEnv(t) {
  process.env.WENAYA_API_URL = API_BASE;
  process.env.NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL = WENAYA;
  process.env.NEXT_PUBLIC_PAYMENTS_PUBLIC_URL = LEGACY;
  t.after(() => {
    delete process.env.WENAYA_API_URL;
    delete process.env.NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL;
    delete process.env.NEXT_PUBLIC_PAYMENTS_PUBLIC_URL;
  });
}

function jsonRequest(body, headers = {}) {
  const request = new Request("http://localhost/api/under/test", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
  // Minimal NextRequest surface: the routes read cookies via request.cookies.
  const jar = new Map();
  const cookieHeader = request.headers.get("cookie");
  if (cookieHeader) {
    for (const part of cookieHeader.split(";")) {
      const trimmed = part.trim();
      const eq = trimmed.indexOf("=");
      if (eq > 0) jar.set(trimmed.slice(0, eq), { value: trimmed.slice(eq + 1) });
    }
  }
  Object.defineProperty(request, "cookies", { value: { get: name => jar.get(name) } });
  return request;
}

/** Mock the server-side upstream fetch. Asserts it only talks to the private API base. */
function mockUpstream(t, handler) {
  const calls = [];
  t.mock.method(globalThis, "fetch", async input => {
    const url = typeof input === "string" ? input : String(input?.url ?? input);
    calls.push(url);
    assert.ok(url.startsWith(API_BASE), "upstream call must target the configured private API base");
    return handler(url);
  });
  return calls;
}

const sessionCookies = { Cookie: "XSRF-TOKEN=fixture-xsrf; we_session=fixture-session" };
const checkoutBody = () => ({ kind: "group", id: 32, key: crypto.randomUUID() });

test("payments/checkout relays only allowlisted destinations and preserves upstream errors", async t => {
  useEnv(t);
  let fixture = { status: 200, body: { data: { url: WENAYA + "/p/" + B43 } } };
  mockUpstream(t, url => {
    assert.ok(url.endsWith("/api/v1/customer/payments/checkout"));
    return Response.json(fixture.body, {
      status: fixture.status,
      headers: { "Set-Cookie": "we_session=fixture-session; Path=/; HttpOnly" },
    });
  });
  const post = () => checkoutPost(jsonRequest(checkoutBody(), sessionCookies));

  let res = await post();
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { url: WENAYA + "/p/" + B43 });
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");
  assert.ok(res.headers.getSetCookie().some(c => c.startsWith("we_session=")), "upstream cookies relayed");

  fixture = { status: 200, body: { data: { url: LEGACY + "/pay/" + HEX64 } } };
  res = await post();
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { url: LEGACY + "/pay/" + HEX64 });

  // Successful upstream, untrusted destination: generic 502, never echoed, cookies still relayed.
  fixture = { status: 200, body: { data: { url: "https://evil.example/pay/" + HEX64 } } };
  res = await post();
  assert.equal(res.status, 502);
  assert.deepEqual(await res.json(), { error: true });
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");
  assert.ok(res.headers.getSetCookie().some(c => c.startsWith("we_session=")));

  // Non-string destinations are not echoed either.
  fixture = { status: 200, body: { data: { url: 12345 } } };
  res = await post();
  assert.equal(res.status, 502);
  assert.deepEqual(await res.json(), { error: true });

  // Upstream errors keep their status with the existing generic error body.
  fixture = { status: 422, body: { error: true, message: "Appointment not payable" } };
  res = await post();
  assert.equal(res.status, 422);
  assert.deepEqual(await res.json(), { error: true });
});

test("payments/checkout keeps the single CSRF reseed-retry", async t => {
  useEnv(t);
  let paymentCalls = 0;
  let csrfCalls = 0;
  mockUpstream(t, url => {
    if (url.endsWith("/sanctum/csrf-cookie")) {
      csrfCalls += 1;
      return new Response(null, { status: 204, headers: { "Set-Cookie": "XSRF-TOKEN=reseeded; Path=/" } });
    }
    paymentCalls += 1;
    if (paymentCalls === 1) return Response.json({ message: "CSRF token mismatch" }, { status: 419 });
    return Response.json({ data: { url: WENAYA + "/p/" + B43 } }, { status: 200 });
  });
  // No browser cookies: the BFF must reseed and retry exactly once, then succeed.
  const res = await checkoutPost(jsonRequest(checkoutBody()));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { url: WENAYA + "/p/" + B43 });
  assert.equal(paymentCalls, 2);
  assert.ok(csrfCalls >= 1);
});

const guestBase = () => ({
  items: [{ slug: "item", quantity: 1 }],
  guest: { name: "Fixture", phone: "000" },
  address: { address_line_1: "Fixture street", city: "Test", zip_code: "00000" },
});

test("products/purchase relays trusted guest/authenticated card URLs; COD and errors untouched", async t => {
  useEnv(t);
  let fixture = { status: 200, body: { error: false, data: { checkout_url: WENAYA + "/p/" + B43, invoice_number: null } } };
  mockUpstream(t, url => {
    assert.ok(url.endsWith("/public/products/guest-purchase") || url.endsWith("/customer/products/purchase"));
    return Response.json(fixture.body, { status: fixture.status, headers: { "Set-Cookie": "shop_session=fixture; Path=/" } });
  });

  // Guest card: trusted branded URL relayed verbatim, cookies + no-store preserved.
  const guestCard = () => ({ ...guestBase(), payment_method: "CARD", checkout_key: crypto.randomUUID() });
  let res = await purchasePost(jsonRequest(guestCard()));
  assert.equal(res.status, 200);
  let json = await res.json();
  assert.equal(json.data.checkout_url, WENAYA + "/p/" + B43);
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.ok(res.headers.getSetCookie().some(c => c.startsWith("shop_session=")));

  // Guest card: untrusted destination -> generic 502, not echoed, no data block at all.
  fixture.body = { error: false, data: { checkout_url: "https://evil.example/pay/" + HEX64, invoice_number: null } };
  res = await purchasePost(jsonRequest(guestCard()));
  assert.equal(res.status, 502);
  json = await res.json();
  assert.equal(json.error, true);
  assert.ok(!("data" in json));
  assert.equal(res.headers.get("Cache-Control"), "no-store");

  // Guest card: legacy URL accepted while configured (rollback).
  fixture.body = { error: false, data: { checkout_url: LEGACY + "/pay/" + HEX64, invoice_number: null } };
  res = await purchasePost(jsonRequest(guestCard()));
  assert.equal(res.status, 200);
  json = await res.json();
  assert.equal(json.data.checkout_url, LEGACY + "/pay/" + HEX64);

  // Guest COD: no checkout URL involved, invoice contract unchanged.
  fixture.body = { error: false, data: { invoice_number: "INV-7" } };
  res = await purchasePost(jsonRequest({ ...guestBase(), payment_method: "COD" }));
  assert.equal(res.status, 200);
  json = await res.json();
  assert.equal(json.data.invoice_number, "INV-7");

  // Upstream validation errors keep their status and body.
  fixture = { status: 422, body: { error: true, message: "Invalid items" } };
  res = await purchasePost(jsonRequest(guestCard()));
  assert.equal(res.status, 422);
  json = await res.json();
  assert.equal(json.message, "Invalid items");

  // Authenticated card (cookie session): same destination gating on the auth upstream path.
  const authCard = () => ({ items: [{ slug: "item", quantity: 1 }], address_id: 3, payment_method: "CARD", checkout_key: crypto.randomUUID() });
  fixture = { status: 200, body: { error: false, data: { checkout_url: "https://evil.example/pay/" + HEX64 } } };
  res = await purchasePost(jsonRequest(authCard(), sessionCookies));
  assert.equal(res.status, 502);
  json = await res.json();
  assert.equal(json.error, true);
  assert.ok(!("data" in json));

  fixture = { status: 200, body: { error: false, data: { checkout_url: LEGACY + "/pay/" + HEX64 } } };
  res = await purchasePost(jsonRequest(authCard(), sessionCookies));
  assert.equal(res.status, 200);
  json = await res.json();
  assert.equal(json.data.checkout_url, LEGACY + "/pay/" + HEX64);
});

test("products/purchase requires a trusted string destination on every successful card answer", async t => {
  useEnv(t);
  let body = { error: false, data: {} };
  mockUpstream(t, url => {
    assert.ok(url.endsWith("/public/products/guest-purchase") || url.endsWith("/customer/products/purchase"));
    return Response.json(body, { status: 200, headers: { "Set-Cookie": "shop_session=fixture; Path=/" } });
  });
  const guestCard = () => ({ ...guestBase(), payment_method: "CARD", checkout_key: crypto.randomUUID() });
  const authCard = () => ({ items: [{ slug: "item", quantity: 1 }], address_id: 3, payment_method: "CARD", checkout_key: crypto.randomUUID() });

  const expectGate = async (makeReq, label) => {
    const res = await purchasePost(makeReq());
    assert.equal(res.status, 502, label);
    const json = await res.json();
    assert.equal(json.error, true);
    assert.ok(!("data" in json), "untrusted value must not be echoed");
    assert.ok(res.headers.getSetCookie().some(c => c.startsWith("shop_session=")), "cookies preserved");
  };

  // Missing destination (field absent, null, wrong type) on a successful card answer.
  body = { error: false, data: {} };
  await expectGate(() => jsonRequest(guestCard()), "guest missing");
  body = { error: false, data: { checkout_url: null } };
  await expectGate(() => jsonRequest(guestCard()), "guest null");
  body = { error: false, data: { checkout_url: {} } };
  await expectGate(() => jsonRequest(guestCard()), "guest object");
  body = { error: false, data: { checkout_url: ["x"] } };
  await expectGate(() => jsonRequest(guestCard()), "guest array");
  body = { error: false, data: null };
  await expectGate(() => jsonRequest(authCard(), sessionCookies), "auth null data");
  body = { error: false, data: { checkout_url: ["x"] } };
  await expectGate(() => jsonRequest(authCard(), sessionCookies), "auth array");

  // Valid destinations still relay (both flows).
  body = { error: false, data: { checkout_url: WENAYA + "/p/" + B43, invoice_number: null } };
  let res = await purchasePost(jsonRequest(guestCard()));
  assert.equal(res.status, 200);
  assert.equal((await res.json()).data.checkout_url, WENAYA + "/p/" + B43);
  body = { error: false, data: { checkout_url: LEGACY + "/pay/" + HEX64 } };
  res = await purchasePost(jsonRequest(authCard(), sessionCookies));
  assert.equal(res.status, 200);
  assert.equal((await res.json()).data.checkout_url, LEGACY + "/pay/" + HEX64);

  // COD never needs a link: a null checkout_url must not gate the invoice.
  body = { error: false, data: { invoice_number: "INV-9", checkout_url: null } };
  res = await purchasePost(jsonRequest({ ...guestBase(), payment_method: "COD" }));
  assert.equal(res.status, 200);
  assert.equal((await res.json()).data.invoice_number, "INV-9");

  // Genuine card errors are preserved, not gated.
  body = { error: true, message: "Card declined" };
  res = await purchasePost(jsonRequest(guestCard()));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { error: true, message: "Card declined" });
});

test("products/purchase answers every exit with no-store and no-referrer", async t => {
  useEnv(t);
  let phase = "unused";
  mockUpstream(t, () => {
    if (phase === "throw") throw new Error("network down");
    throw new Error("unexpected upstream call in phase " + phase);
  });

  let res = await purchasePost(jsonRequest({}));
  assert.equal(res.status, 400); // invalid payload
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");

  const broken = new Request("http://localhost/api/under/test", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{",
  });
  res = await purchasePost(broken);
  assert.equal(res.status, 400); // invalid JSON
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");

  process.env.PRODUCT_API_BASE_URL = "https://other.test"; // forces the 409 environment gate
  res = await purchasePost(jsonRequest({ ...guestBase(), payment_method: "COD" }));
  delete process.env.PRODUCT_API_BASE_URL;
  assert.equal(res.status, 409); // environment mismatch
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");

  phase = "throw";
  res = await purchasePost(jsonRequest({ ...guestBase(), payment_method: "COD" }));
  assert.equal(res.status, 502); // upstream failure
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");
});

test("payments/checkout answers every exit with no-store and no-referrer", async t => {
  useEnv(t);
  let phase = "pass";
  mockUpstream(t, url => {
    if (phase === "throw") throw new Error("network down");
    if (url.endsWith("/sanctum/csrf-cookie")) {
      return new Response(null, { status: 204, headers: { "Set-Cookie": "XSRF-TOKEN=reseeded; Path=/" } });
    }
    if (phase === "419") return Response.json({ message: "CSRF" }, { status: 419 });
    return Response.json({ data: { url: WENAYA + "/p/" + B43 } }, { status: 200 });
  });

  let res = await checkoutPost(jsonRequest({ kind: "bogus", id: 1, key: "x" }));
  assert.equal(res.status, 422); // input validation (no upstream call)
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");

  phase = "throw";
  res = await checkoutPost(jsonRequest(checkoutBody(), sessionCookies));
  assert.equal(res.status, 502); // upstream failure
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");

  phase = "419";
  res = await checkoutPost(jsonRequest(checkoutBody()));
  assert.equal(res.status, 419); // reseed once, still rejected
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");
});
