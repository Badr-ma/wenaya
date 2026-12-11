import assert from "node:assert/strict";
import { test } from "node:test";
import { NextRequest } from "next/server.js";
import { GET as catalogue } from "../src/app/api/produits/route.ts";
import { POST as purchase } from "../src/app/api/products/purchase/route.ts";
import { fetchPublicProductBySlug } from "../src/lib/products/api-adapter.ts";
import { canSubmitProductPurchases } from "../src/lib/products/product-api-base.ts";
import { getPatientApiBase } from "../src/lib/patient-auth/config.ts";

const development = "https://dev-shop.example.test";
const publicProducts = "https://read-only-shop.example.test";
const prefix = "/api/v2/wenaya-clinic/public/products";
process.env.WENAYA_API_URL = development;

function override(t, value) {
  const before = process.env.PRODUCT_API_BASE_URL;
  if (value === undefined) delete process.env.PRODUCT_API_BASE_URL;
  else process.env.PRODUCT_API_BASE_URL = value;
  t.after(() => {
    if (before === undefined) delete process.env.PRODUCT_API_BASE_URL;
    else process.env.PRODUCT_API_BASE_URL = before;
  });
}

test("public catalogue and details use the override without patient credentials or redirect following", async (t) => {
  override(t, publicProducts + "/");
  const urls = [];
  t.mock.method(globalThis, "fetch", async (request, options) => {
    urls.push(request.url);
    assert.equal(request.method, "GET");
    assert.equal(request.credentials, "omit");
    assert.equal(request.redirect, "error");
    for (const header of ["cookie", "authorization", "x-xsrf-token"]) {
      assert.equal(request.headers.has(header), false);
    }
    assert.deepEqual(options.next, { revalidate: 60 });
    return Response.json({ data: request.url.includes("?") ? [] : { slug: "sample" } });
  });
  const request = new Request("http://localhost/api/produits", {
    headers: { Cookie: "we_session=development", Authorization: "Bearer development" },
  });
  assert.equal((await catalogue(request)).status, 200);
  assert.equal((await fetchPublicProductBySlug("sample")).slug, "sample");
  assert.deepEqual(urls, [publicProducts + prefix + "?limit=100", publicProducts + prefix + "/sample"]);
  assert.equal(getPatientApiBase(), development);
});

test("no override keeps public reads on development even when development is unavailable", async (t) => {
  override(t, undefined);
  const urls = [];
  t.mock.method(console, "error", () => {});
  t.mock.method(globalThis, "fetch", async (request) => {
    urls.push(request.url);
    return Response.json({ error: true }, { status: 500 });
  });
  assert.equal((await catalogue(new Request("http://localhost/api/produits"))).status, 503);
  assert.deepEqual(urls, [development + prefix + "?limit=100"]);
  assert.equal(canSubmitProductPurchases(), true);
});

test("a mismatched override or invalid override blocks every purchase branch before forwarding", async (t) => {
  override(t, publicProducts);
  const fetch = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("No upstream request is permitted");
  });
  const items = [{ slug: "sample", quantity: 1 }];
  for (const body of [
    { items, address_id: 1 },
    { items, guest: { name: "Sample", phone: "sample-phone" }, address: { address_line_1: "Sample Street", zip_code: "12345", city: "Sample" } },
  ]) {
    const res = await purchase(new NextRequest("http://localhost/api/products/purchase", {
      method: "POST", headers: { Cookie: "we_session=development" }, body: JSON.stringify(body),
    }));
    assert.equal(res.status, 409);
    assert.equal((await res.json()).code, "PURCHASE_ENVIRONMENT_MISMATCH");
  }
  process.env.PRODUCT_API_BASE_URL = "https://user:pass@read-only-shop.example.test";
  assert.equal(canSubmitProductPurchases(), false);
  process.env.PRODUCT_API_BASE_URL = development + "/";
  assert.equal(canSubmitProductPurchases(), true);
  assert.equal(fetch.mock.callCount(), 0);
});
