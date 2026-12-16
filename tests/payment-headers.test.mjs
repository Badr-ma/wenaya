import { test } from "node:test";
import assert from "node:assert/strict";
import config from "../next.config.ts";

// Merge semantics (next.config.js `headers`, Next 16 docs "Header Overriding
// Behavior"): when several rules match a path and set the same key, the LAST
// matching rule wins. The general `/(.*)` rule sets the site-wide referrer
// policy, so the stricter payment-path rules must come after it to guarantee
// `no-referrer` survives merging on exactly those two API paths.
test("payment API paths keep the strict privacy headers after config merging", async () => {
  const rules = await config.headers();
  const keys = rule => rule.headers.map(h => h.key);

  const general = rules.find(rule => rule.source === "/(.*)");
  assert.ok(general, "general site-wide header rule exists");
  assert.ok(general.headers.some(h => h.key === "Referrer-Policy" && h.value === "strict-origin-when-cross-origin"),
    "rest of the site keeps the general policy (no global weakening)");
  const generalIndex = rules.indexOf(general);

  const scoped = rules.filter(rule =>
    rule.source === "/api/payments/:path*" || rule.source === "/api/products/purchase");
  assert.equal(scoped.length, 2, "exactly the two payment API paths are scoped");

  for (const rule of scoped) {
    assert.ok(rules.indexOf(rule) > generalIndex, "scoped rule must follow the general rule (last match wins)");
    assert.deepEqual(keys(rule).sort(), ["Cache-Control", "Referrer-Policy"], "only the two privacy keys are scoped");
    assert.deepEqual(rule.headers.find(h => h.key === "Referrer-Policy"),
      { key: "Referrer-Policy", value: "no-referrer" });
    assert.deepEqual(rule.headers.find(h => h.key === "Cache-Control"),
      { key: "Cache-Control", value: "no-store" });
  }
});
