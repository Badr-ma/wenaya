import assert from "node:assert/strict";
import { test } from "node:test";
import { reviewDistribution, visibleProductReviews } from "@/lib/products/reviews";
import { mapBackendProductToProduct } from "@/lib/products/api-adapter";

const fixture = [
  { id: "a", author: "Test reader", rating: 5, title: "First", body: "Useful feedback", publishedAt: "2026-01-01", verifiedPurchase: true },
  { id: "b", author: "Test reader", rating: 2, title: "Second", body: "Other feedback", publishedAt: "2026-02-01" },
  { id: "c", author: "Test reader", rating: 5, title: "Third", body: "Different feedback", publishedAt: "2026-03-01", verifiedPurchase: false },
];

test("product detail retains an explicitly empty review count without assigning a rating", () => {
  const product = { id: 1, slug: "test", name: "Test", description: null, price: 100, currency: "MAD", availability: "in_stock", rating: null, reviews: 0 };
  const mapped = mapBackendProductToProduct(product);
  assert.equal(mapped.reviewCount, 0);
  assert.equal(mapped.rating, undefined);
});

test("review distribution counts only supplied records, including an empty feed", () => {
  assert.deepEqual(reviewDistribution([]).map((entry) => entry.count), [0, 0, 0, 0, 0]);
  assert.deepEqual(reviewDistribution(fixture).map((entry) => entry.count), [2, 0, 0, 1, 0]);
});

test("review search, rating filtering and date/rating sorting compose without changing the feed", () => {
  assert.deepEqual(visibleProductReviews(fixture, "feedback", 5, "newest").map((entry) => entry.id), ["c", "a"]);
  assert.deepEqual(visibleProductReviews(fixture, "", null, "lowest").map((entry) => entry.id), ["b", "a", "c"]);
  assert.deepEqual(visibleProductReviews(fixture, "SECOND", null, "oldest").map((entry) => entry.id), ["b"]);
  assert.deepEqual(visibleProductReviews(fixture, "missing", null, "highest"), []);
  assert.deepEqual(fixture.map((entry) => entry.id), ["a", "b", "c"]);
});
