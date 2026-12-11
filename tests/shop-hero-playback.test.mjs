import assert from "node:assert/strict";
import test from "node:test";
import { prefersShopPoster } from "../src/lib/products/hero-playback.ts";

test("the film defaults to its poster when motion or data preferences require it", () => {
  assert.equal(prefersShopPoster(true, false, "4g"), true);
  assert.equal(prefersShopPoster(false, true, "4g"), true);
  assert.equal(prefersShopPoster(false, false, "2g"), true);
  assert.equal(prefersShopPoster(false, false, "slow-2g"), true);
});

test("ordinary and undetectable connections can autoplay the film", () => {
  assert.equal(prefersShopPoster(false, false, "4g"), false);
  assert.equal(prefersShopPoster(false), false);
});
