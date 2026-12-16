import assert from "node:assert/strict";
import { test } from "node:test";
import { NextRequest } from "next/server.js";
import { GET as getCatalogue } from "../src/app/api/produits/route.ts";
import { POST as purchase } from "../src/app/api/products/purchase/route.ts";
import { cataloguePage } from "../src/lib/products/catalogue.ts";
import { mapBackendProductToListItem, mapBackendProductToProduct, mapBackendProductToProductItem } from "../src/lib/products/api-adapter.ts";
import { readStoredCart } from "../src/lib/products/purchase-validation.ts";
import { selectProductRecommendations } from "../src/lib/products/recommendations.ts";
import { mockHttp } from "./helpers/mock-http.mjs";

const upstream = "https://shop.example.test";
process.env.WENAYA_API_URL = upstream;

const products = Array.from({ length: 14 }, (_, index) => ({
  id: index + 1, slug: `product-${index + 1}`, name: `Product ${index + 1}`,
  price: 45000, currency: "MAD", availability: "in_stock", rating: index,
}));

function catalogue(query = "") {
  return getCatalogue(new Request(`http://localhost/api/produits${query}`));
}

function submit(body) {
  return purchase(new NextRequest("http://localhost/api/products/purchase", {
    method: "POST", body: JSON.stringify(body),
    headers: { "Content-Type": "application/json", Cookie: "we_session=test; XSRF-TOKEN=test" },
  }));
}

test("SSR seed and catalogue GET share sorting and pagination", async (t) => {
  mockHttp(t, async (url) => {
    assert.equal(url, `${upstream}/api/v2/wenaya-clinic/public/products?limit=100`);
    return Response.json({ data: products });
  });
  const first = await catalogue("?page=1&limit=12&sort=bestRated");
  const second = await catalogue("?page=2&limit=12&sort=bestRated");
  const seed = cataloguePage(products);
  assert.deepEqual(await first.json(), JSON.parse(JSON.stringify(seed)));
  assert.equal(seed.items[0].slug, "product-14");
  assert.equal(seed.items.length, 12);
  assert.equal(seed.hasMore, true);
  assert.deepEqual((await second.json()).items.map((item) => item.slug), ["product-2", "product-1"]);
  assert.deepEqual((await (await catalogue("?page=3")).json()).items, []);
  assert.equal((await (await catalogue("?limit=invalid&page=NaN")).json()).items.length, 12);
});

test("empty catalogue, unmatched filters, and upstream failures have distinct results", async (t) => {
  let response = () => Response.json({ data: [] });
  mockHttp(t, async () => response());
  assert.equal((await (await catalogue()).json()).catalogueTotal, 0);
  response = () => Response.json({ data: products });
  const unmatched = await (await catalogue("?search=missing")).json();
  assert.equal(unmatched.catalogueTotal, 14);
  assert.equal(unmatched.total, 0);

  t.mock.method(console, "error", () => undefined);
  for (const fail of [
    () => Response.json({ message: "Missing bucket" }, { status: 500 }),
    () => Response.json({ error: true, data: [] }),
    () => Response.json({ message: "Malformed response" }),
    () => { throw new TypeError("offline"); },
  ]) {
    response = fail;
    const failed = await catalogue();
    assert.equal(failed.status, 503);
    assert.equal(failed.headers.get("cache-control"), "no-store");
    assert.deepEqual(await failed.json(), { error: "CATALOGUE_UNAVAILABLE" });
  }
});

test("facets belong to the complete catalogue across pages, combined filters and zero matches", () => {
  const available = products.map((product, i) => ({
    ...product,
    category: i === 0 ? "Tea" : i === 1 ? null : "Skin",
    goals: i === 0 ? ["Rest", "rest", "Sleep, evening"] : i === 2 ? ["Energy"] : [],
    topics: i === 0 ? ["Herbs"] : i === 2 ? ["Botanicals"] : [],
  }));
  const full = cataloguePage(available);
  assert.deepEqual(full.facets.categories, [{ value: "Skin", count: 12 }, { value: "Tea", count: 1 }]);
  assert.equal(full.facets.goals.find(({ value }) => value === "Rest").count, 1);
  assert.equal(full.items.some(({ category }) => category === "Tea"), false);
  const matching = cataloguePage(available, new URLSearchParams({ category: "tea", "goals[]": "Sleep, evening", topics: "Herbs" }));
  assert.deepEqual(matching.items.map(({ slug }) => slug), ["product-1"]);
  for (const params of ["page=2", "category=Tea&topics=Botanicals", "search=missing"]) {
    assert.deepEqual(cataloguePage(available, new URLSearchParams(params)).facets, full.facets);
  }
  assert.deepEqual(cataloguePage(products).facets, { categories: [], topics: [], goals: [] });
  assert.deepEqual(cataloguePage([{ ...products[0], category: "Tea" }]).facets.categories, [{ value: "Tea", count: 1 }]);
  assert.equal(mapBackendProductToProductItem(products[0]).category, undefined);
});

test("the proxy follows Laravel pages and fails closed when an upstream page is missing", async (t) => {
  let secondPageAvailable = true;
  const urls = [];
  t.mock.method(console, "error", () => {});
  mockHttp(t, async (url) => {
    urls.push(url);
    const second = new URL(url).searchParams.get("page") === "2";
    if (second && !secondPageAvailable) return new Response(null, { status: 500 });
    return Response.json({
      data: second ? [{ ...products[13], category: "Tea" }] : products.slice(0, 13),
      meta: { current_page: second ? 2 : 1, last_page: 2, total: 14 },
    });
  });
  const populated = await (await catalogue()).json();
  assert.equal(populated.catalogueTotal, 14);
  assert.deepEqual(populated.facets.categories, [{ value: "Tea", count: 1 }]);
  assert.equal(urls.length, 2);
  secondPageAvailable = false;
  assert.equal((await catalogue()).status, 503);
  secondPageAvailable = true;
  assert.equal((await (await catalogue()).json()).catalogueTotal, 14);
});

test("price sorting requires comparable values and leaves invalid prices unavailable", () => {
  const entries = [
    { ...products[0], price: 25000 },
    { ...products[1], price: 15000 },
    { ...products[2], price: null },
    { ...products[3], price: -100 },
  ];
  const low = cataloguePage(entries, new URLSearchParams("sort=priceLow"));
  assert.deepEqual(low.sortOptions, ["newest", "priceLow", "priceHigh"]);
  assert.deepEqual(low.items.map(({ price }) => price), [150, 250, undefined, undefined]);
  assert.deepEqual(cataloguePage(entries, new URLSearchParams("sort=priceHigh")).items.map(({ price }) => price), [250, 150, undefined, undefined]);
  entries[1].currency = "EUR";
  assert.deepEqual(cataloguePage(entries).sortOptions, ["newest"]);
  assert.equal(mapBackendProductToProductItem({ ...products[0], price: Infinity }).price, undefined);
});

test("the adapter preserves ordered API images and leaves missing media empty", () => {
  const product = { ...products[0], image: "/one.jpg" };
  assert.deepEqual(mapBackendProductToProduct({ ...product, images: ["/one.jpg", "/two.jpg"] }).images.map((image) => image.src), ["/one.jpg", "/two.jpg"]);
  assert.deepEqual(mapBackendProductToProduct({ ...product, images: [] }).images.map((image) => image.src), ["/one.jpg"]);
  assert.deepEqual(mapBackendProductToProduct({ ...product, image: null }).images, []);
});

test("shop sorting defaults to newest and only ranks attested review aggregates", () => {
  const dated = [
    { ...products[0], created_at: "2026-02-01", rating: 5, reviews: 5000 },
    { ...products[1], created_at: "2026-03-01", rating: 4.8, reviews: 20, reviews_verified: true },
    { ...products[2], created_at: "2026-04-01" },
  ];
  assert.deepEqual(cataloguePage(dated).items.map((item) => item.slug), ["product-3", "product-2", "product-1"]);
  const rated = cataloguePage(dated, new URLSearchParams("sort=bestRated"));
  assert.equal(rated.hasVerifiedReviews, true);
  assert.deepEqual(rated.items.map((item) => item.slug), ["product-2", "product-3", "product-1"]);
  const unverified = dated.map((product) => ({ ...product, reviews_verified: false }));
  assert.equal(cataloguePage(unverified).hasVerifiedReviews, false);
  assert.deepEqual(cataloguePage(unverified, new URLSearchParams("sort=mostPopular")).items.map((item) => item.slug), ["product-3", "product-2", "product-1"]);
});

test("recommendation shelves exclude the current product and share no product IDs", () => {
  const product = mapBackendProductToProduct({ ...products[0], category: "category-a", brand: "brand-a" });
  const related = { ...product, id: "2", slug: "related" };
  const brand = { ...product, id: "3", slug: "brand", category: "category-b" };
  const recommendations = selectProductRecommendations(product, [{ ...product, slug: "alias" }, related, { ...related, slug: "duplicate" }, brand]);
  assert.deepEqual(recommendations.relatedProducts, [related]);
  assert.deepEqual(recommendations.brandProducts, [brand]);
  assert.deepEqual(selectProductRecommendations(product, [related]).brandProducts, []);
});

test("unverified and malformed review aggregates never reach shop display models", () => {
  const product = { ...products[0], rating: 4.5, reviews: 500 };
  for (const map of [mapBackendProductToProduct, mapBackendProductToProductItem, mapBackendProductToListItem]) {
    for (const invalid of [product, { ...product, reviews_verified: true, reviews: 0 }, { ...product, reviews_verified: true, rating: 6 }]) {
      const mapped = map(invalid);
      assert.equal(mapped.rating, undefined);
      assert.equal(mapped.reviewCount ?? mapped.reviews, undefined);
    }
    const verified = map({ ...product, reviews_verified: true });
    assert.equal(verified.rating, 4.5);
    assert.equal(verified.reviewCount ?? verified.reviews, 500);
  }
});

test("cart hydration discards invalid quantities without discarding good lines", () => {
  const good = { productSlug: "product-1", productName: "Product 1", image: "", unitPrice: 450, currency: "MAD", quantity: 2 };
  const bad = [0, -1, 1.5, "2", Infinity, NaN, Number.MAX_SAFE_INTEGER + 1]
    .map((quantity, index) => ({ ...good, productSlug: `invalid-${index}`, quantity }));
  assert.deepEqual(readStoredCart([null, ...bad, good, { ...good, quantity: 5 }]), [good]);
});

const items = [{ slug: "product-1", quantity: 2, unitPrice: 1 }];
const guest = { name: "Test Buyer", phone: "test-phone" };
const address = { address_line_1: "Test Street", zip_code: "12345", city: "Test City" };

test("invalid, mixed-identity and non-COD payloads never reach upstream", async (t) => {
  let calls = 0;
  mockHttp(t, async () => {
    calls++;
    throw new Error("Unexpected outbound request");
  });
  for (const body of [
    null, {}, { items: [], address_id: 1 },
    { items, address_id: 1, payment_method: "card" },
    { items, address_id: 1, guest, address },
    { items, guest }, { items, guest, address: { ...address, city: "" } },
    { items: [items[0], items[0]], address_id: 1 },
    ...[0, 1.2, "2", -1].map((quantity) => ({ items: [{ slug: "product-1", quantity }], address_id: 1 })),
  ]) assert.equal((await submit(body)).status, 400);
  assert.equal(calls, 0);
});

test("guest and authenticated COD requests forward only allowed fields", async (t) => {
  const forwarded = [];
  mockHttp(t, async (url, request) => {
    assert.equal(new URL(url).origin, upstream);
    forwarded.push({ url, body: JSON.parse(request.body), cookie: request.headers.get("cookie") });
    return Response.json({ error: false, data: { invoice_number: "test-only" } });
  });
  assert.equal((await submit({ items, guest, address })).status, 200);
  assert.equal((await submit({ items, address_id: 42 })).status, 200);
  assert.deepEqual(forwarded.map(({ url }) => new URL(url).pathname), [
    "/api/v2/wenaya-clinic/public/products/guest-purchase",
    "/api/v2/wenaya-clinic/customer/products/purchase",
  ]);
  assert.equal(forwarded[0].cookie, null);
  assert.match(forwarded[1].cookie, /we_session=test/);
  assert.deepEqual(forwarded.map(({ body }) => [body.items, body.payment_method]), [
    [[{ slug: "product-1", quantity: 2 }], "COD"],
    [[{ slug: "product-1", quantity: 2 }], "COD"],
  ]);
});

test("ambiguous upstream outcomes produce a gateway error without automatic resubmission", async (t) => {
  let calls = 0;
  mockHttp(t, async () => {
    calls++;
    if (calls === 1) return Response.json({});
    throw new TypeError("connection lost");
  });
  assert.equal((await submit({ items, guest, address })).status, 502);
  assert.equal((await submit({ items, guest, address })).status, 502);
  assert.equal(calls, 2);
});

test("authenticated checkout reseeds CSRF and retries only once on a 419", async (t) => {
  const requests = [];
  mockHttp(t, async (url, request) => {
    requests.push({ path: new URL(url).pathname, method: request.method, token: request.headers.get("x-xsrf-token") });
    if (requests.length === 2) {
      const headers = new Headers();
      headers.append("Set-Cookie", "we_session=renewed; Path=/; HttpOnly");
      headers.append("Set-Cookie", "XSRF-TOKEN=renewed; Path=/");
      return new Response(null, { status: 204, headers });
    }
    return Response.json({ error: true }, { status: 419 });
  });
  const response = await submit({ items, address_id: 42 });
  assert.equal(response.status, 419);
  assert.deepEqual(requests, [
    { path: "/api/v2/wenaya-clinic/customer/products/purchase", method: "POST", token: "test" },
    { path: "/sanctum/csrf-cookie", method: "GET", token: null },
    { path: "/api/v2/wenaya-clinic/customer/products/purchase", method: "POST", token: "renewed" },
  ]);
});
