import { test } from "node:test";
import assert from "node:assert/strict";
import { buildCheckoutAllowlist, validateCheckoutUrl, openCheckout } from "@/lib/online-checkout";

// Laravel generates exactly two checkout link shapes:
//   branded — {configured origin}/p/{43 base64url chars}   (Wenaya / Yolo)
//   legacy  — {configured base}[/prefix]/pay/{64 hex}      (rollback)
const B43 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopq"; // exactly 43 base64url chars
const B43_DASHED = `_${"z".repeat(41)}-`; // 43 chars incl. both base64url specials
const HEX64 = "0123456789abcdef".repeat(4); // exactly 64 lower-case hex chars
assert.equal(B43.length, 43);
assert.equal(B43_DASHED.length, 43);
assert.equal(HEX64.length, 64);

const WENAYA = "https://pay.wenaya.example";
const YOLO = "https://pay.yolo.example";
const LEGACY = "https://merchant.test";
const PREFIXED_LEGACY = "https://legacy.example/base/prefix";
const PORTED_LEGACY = "https://merchant.test:8443";
const SANDBOX = "https://sandbox-payments.example";

const FULL = buildCheckoutAllowlist({ wenaya: WENAYA, yolo: YOLO, legacy: LEGACY });

function accepts(config, url) {
  const result = validateCheckoutUrl(url, buildCheckoutAllowlist(config));
  assert.ok(result instanceof URL, "expected acceptance");
  assert.equal(result.href, url, "navigates with the exact validated URL");
}

function rejects(allowlist, url) {
  assert.equal(validateCheckoutUrl(url, allowlist), null, "expected rejection");
}

test("validator accepts both Laravel formats only on their configured bases", () => {
  accepts({ wenaya: WENAYA }, `${WENAYA}/p/${B43}`);
  accepts({ yolo: YOLO }, `${YOLO}/p/${B43_DASHED}`);
  accepts({ legacy: LEGACY }, `${LEGACY}/pay/${HEX64}`);
  accepts({ legacy: PREFIXED_LEGACY }, `${PREFIXED_LEGACY}/pay/${HEX64}`);
  accepts({ legacy: PORTED_LEGACY }, `${PORTED_LEGACY}/pay/${HEX64}`);
  accepts({ legacy: `${LEGACY}/` }, `${LEGACY}/pay/${HEX64}`);
  // Explicit sandbox domain (configured verbatim, no wildcards).
  accepts({ wenaya: SANDBOX }, `${SANDBOX}/p/${B43}`);
});

test("validator rejects unknown hosts, lookalikes and format mixing", () => {
  for (const url of [
    `https://evil.example/pay/${HEX64}`,
    `https://merchant.test.evil.example/pay/${HEX64}`,
    `https://pay.wenaya.example.evil.example/p/${B43}`,
    `https://sub.sandbox-payments.example/p/${B43}`,
    `https://pay.wenaya.example:8443/p/${B43}`,
    `https://pay.wenaya.example/pay/${HEX64}`, // branded origin, legacy path
    `https://merchant.test/p/${B43}`, // legacy origin, branded path
    `https://yolo.example/p/${B43}`, // yolo never configured here
  ]) rejects(FULL, url);
});

test("validator rejects malformed tokens and extra paths", () => {
  for (const url of [
    `https://pay.wenaya.example/p/${B43.slice(0, 42)}`,
    `https://pay.wenaya.example/p/${B43}+`,
    `https://pay.wenaya.example/p/${B43}/`,
    `https://pay.wenaya.example/p/${B43}/extra`,
    `https://merchant.test/pay/${HEX64.slice(0, 63)}`,
    `https://merchant.test/pay/${HEX64}f`,
    `https://merchant.test/pay/${"A".repeat(64)}`, // upper-case hex
    `https://merchant.test/pay/${HEX64}/extra`,
    `https://merchant.test/pay/${HEX64}/`,
  ]) rejects(FULL, url);
  rejects(buildCheckoutAllowlist({ legacy: PREFIXED_LEGACY }), `https://legacy.example/wrong/pay/${HEX64}`);
});

test("validator rejects unsafe raw input before URL normalization", () => {
  for (const url of [
    ` ${LEGACY}/pay/${HEX64}`,
    `${LEGACY}/pay/${HEX64} `,
    `https://merchant.test/deep/../pay/${HEX64}`, // dot segment launders on parse
    `https://merchant.test/./pay/${HEX64}`,
    `https://pay.wenaya.example/x/../p/${B43}`,
    `https://merchant.test/%70ay/${HEX64}`, // percent escapes
    `https://merchant.test/pay/${HEX64.slice(0, 62)}%41`,
    `https://merchant.test\\@evil.example/pay/${HEX64}`, // backslash
    `${LEGACY}/pay/${HEX64}\n`,
    `${LEGACY}/pay/${HEX64}\t`,
    `${LEGACY}/pay/${HEX64}\x7f`,
    `https://user:pass@merchant.test/pay/${HEX64}`, // userinfo
    `https://user@merchant.test/pay/${HEX64}`,
  ]) rejects(FULL, url);
  for (const value of [null, undefined, 123, {}, [], false]) rejects(FULL, value);
});

test("validator rejects non-HTTPS, relative and decorated destinations", () => {
  for (const url of [
    `http://merchant.test/pay/${HEX64}`,
    `javascript:void(0)`,
    `/pay/${HEX64}`,
    `pay/${HEX64}`,
    `//merchant.test/pay/${HEX64}`,
    `${LEGACY}/pay/${HEX64}?tracking`,
    `${LEGACY}/pay/${HEX64}#section`,
    `${WENAYA}/p/${B43}?id=1`,
    `${WENAYA}/p/${B43}#section`,
  ]) rejects(FULL, url);
});

test("validator fails closed when nothing is configured", () => {
  const empty = buildCheckoutAllowlist({});
  rejects(empty, `${LEGACY}/pay/${HEX64}`);
  rejects(empty, `${WENAYA}/p/${B43}`);
  rejects(buildCheckoutAllowlist({ wenaya: "not a url", yolo: "http://insecure.example", legacy: "ftp://legacy.example" }), `${LEGACY}/pay/${HEX64}`);
});

test("openCheckout navigates once with the exact URL, never on rejection", async t => {
  process.env.NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL = WENAYA;
  process.env.NEXT_PUBLIC_PAYMENTS_YOLO_PUBLIC_URL = YOLO;
  process.env.NEXT_PUBLIC_PAYMENTS_PUBLIC_URL = LEGACY;
  t.after(() => {
    delete process.env.NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL;
    delete process.env.NEXT_PUBLIC_PAYMENTS_YOLO_PUBLIC_URL;
    delete process.env.NEXT_PUBLIC_PAYMENTS_PUBLIC_URL;
    delete globalThis.window;
  });
  const seen = [];
  globalThis.window = { location: { assign: value => seen.push(value) } };

  const branded = `${YOLO}/p/${B43}`;
  const legacy = `${LEGACY}/pay/${HEX64}`;
  openCheckout(branded);
  openCheckout(legacy);
  assert.deepEqual(seen, [branded, legacy]);

  for (const value of [`https://evil.example/pay/${HEX64}`, `${WENAYA}/p/${B43}?tracking`, `http://${"merchant.test"}/pay/${HEX64}`]) {
    assert.throws(() => openCheckout(value), /Invalid checkout URL/);
  }
  assert.throws(() => openCheckout(null), /Payment unavailable/);
  assert.throws(() => openCheckout(undefined), /Payment unavailable/);
  assert.equal(seen.length, 2, "rejections never navigate");
});

test("purchase envelope drives final navigation or a safe no-op, unchanged behavior", async t => {
  process.env.NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL = WENAYA;
  process.env.NEXT_PUBLIC_PAYMENTS_PUBLIC_URL = LEGACY;
  t.after(() => {
    delete process.env.NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL;
    delete process.env.NEXT_PUBLIC_PAYMENTS_PUBLIC_URL;
    delete globalThis.window;
    delete globalThis.fetch;
  });
  const seen = [];
  globalThis.window = { location: { assign: value => seen.push(value) } };

  let checkout_url;
  t.mock.method(globalThis, "fetch", async path => {
    assert.equal(path, "/api/products/purchase");
    // Shape returned by src/app/api/products/purchase/route.ts (Laravel V2 envelope).
    return Response.json({ error: false, data: { checkout_url, invoice_number: null } });
  });

  // Mirrors CheckoutView.tsx card flow: POST /api/products/purchase then openCheckout(json.data?.checkout_url).
  async function placeCardOrder() {
    const response = await fetch("/api/products/purchase", {
      method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin",
    });
    const json = await response.json();
    openCheckout(json.data?.checkout_url);
  }

  checkout_url = `${WENAYA}/p/${B43}`;
  await placeCardOrder();
  checkout_url = `${LEGACY}/pay/${HEX64}`;
  await placeCardOrder();
  assert.deepEqual(seen, [`${WENAYA}/p/${B43}`, `${LEGACY}/pay/${HEX64}`]);

  checkout_url = `https://evil.example/pay/${HEX64}`;
  await assert.rejects(placeCardOrder(), /Invalid checkout URL/);
  checkout_url = undefined; // COD-style success envelope carries no checkout URL
  await assert.rejects(placeCardOrder(), /Payment unavailable/);
  assert.equal(seen.length, 2, "untrusted or missing checkout URLs never navigate");
});

test("validator rejects malformed raw forms that URL normalization would fix", () => {
  for (const url of [
    "https:/merchant.test/pay/" + HEX64, // missing authority slashes
    "https:///merchant.test/pay/" + HEX64, // third slash
    "https://@merchant.test/pay/" + HEX64, // empty userinfo
    "https://:hunter2@merchant.test/pay/" + HEX64, // userinfo (raw @ rejected pre-parse)
    "https://merchant\u200B.test/pay/" + HEX64, // zero-width space in host
    "https://merchant.test/pay/" + HEX64 + "?", // bare query delimiter
    "https://merchant.test/pay/" + HEX64 + "#", // bare fragment delimiter
    WENAYA + "/p/" + B43 + "?",
    WENAYA + "/p/" + B43 + "#",
  ]) rejects(FULL, url);
});

test("malformed base settings disable their format; sandbox and ports keep working", () => {
  const malformedBranded = [
    "https:/pay.wenaya.example", // missing authority slashes
    "https:///pay.wenaya.example", // third slash
    "https://@pay.wenaya.example", // empty userinfo
    WENAYA + "?", // bare query delimiter
    WENAYA + "#", // bare fragment delimiter
    "https://*.wenaya.example", // wildcard
    "https://wenaya.example/../pay", // dot segment
    WENAYA + "//", // more than one trailing slash
    WENAYA + "/app", // branded base must be a bare origin
  ];
  for (const malformed of malformedBranded) {
    rejects(buildCheckoutAllowlist({ wenaya: malformed, legacy: LEGACY }), WENAYA + "/p/" + B43);
  }
  const malformedLegacy = [
    LEGACY + "?",
    LEGACY + "#",
    "https://*.merchant.test",
    "https://merchant.test/../base",
  ];
  for (const malformed of malformedLegacy) {
    rejects(buildCheckoutAllowlist({ legacy: malformed }), LEGACY + "/pay/" + HEX64);
  }
  // A double-segmented prefix is a malformed base: it must not become an
  // allowlist entry that accepts double-segmented paths.
  const doubleSlash = buildCheckoutAllowlist({ legacy: "https://merchant.test/base//prefix" });
  rejects(doubleSlash, LEGACY + "/pay/" + HEX64);
  rejects(doubleSlash, "https://merchant.test/base//prefix/pay/" + HEX64);
  // Explicit sandbox domains and configured ports stay supported.
  accepts({ wenaya: SANDBOX }, SANDBOX + "/p/" + B43);
  accepts({ legacy: PORTED_LEGACY }, PORTED_LEGACY + "/pay/" + HEX64);
  accepts({ legacy: PREFIXED_LEGACY + "/" }, PREFIXED_LEGACY + "/pay/" + HEX64);
  // Legacy prefix exactness: an unprefixed path is allowed only when the base has no prefix.
  rejects(buildCheckoutAllowlist({ legacy: PREFIXED_LEGACY }), "https://legacy.example/pay/" + HEX64);
  rejects(buildCheckoutAllowlist({ legacy: PREFIXED_LEGACY }), "https://legacy.example/base/pay/" + HEX64);
});
