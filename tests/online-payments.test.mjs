import { test } from "node:test";
import assert from "node:assert/strict";
import { validatePurchase } from "@/lib/products/purchase-validation";
import { normalizePatientBookings } from "@/lib/patient-bookings";
import { openCheckout, startCheckout } from "@/lib/online-checkout";

const items = [{ slug: "item", quantity: 1, price: 1 }];
const buyer = { guest: { name: "Fixture", phone: "000" },
  address: { address_line_1: "Fixture", city: "Test", zip_code: "00000" } };

test("guest and signed-in cards require a checkout ID, preserve COD and discard browser prices", () => {
  for (const customer of [buyer, { address_id: 3 }]) {
    const input = { ...customer, items, amount: 1 };
    assert.equal(validatePurchase(input).body.payment_method, "COD");
    const card = { ...input, payment_method: "CARD" };
    assert.equal(validatePurchase(card), null);
    const checkout_key = crypto.randomUUID();
    const result = validatePurchase({ ...card, checkout_key });
    assert.equal(result.body.checkout_key, checkout_key);
    assert.equal(result.body.payment_method, "CARD");
    assert.deepEqual(result.body.items, [{ slug: "item", quantity: 1 }]);
    assert.equal(result.body.amount, undefined);
  }
});

test("only outstanding appointments can offer payment", () => {
  const data = [{id: 1, isPaid: 0}, {id: 2, isPaid: 1}, {id: 3, isPaid: false, booking_status: "canceled"}];
  const page = normalizePatientBookings({data: {today: {data, current_page: 1, last_page: 1, total: 3}}}, "appointments", "today");
  assert.deepEqual(page.items.map(i => !!i.payable), [true, false, false]);
});

test("checkout sends a reference and redirects only to opaque HTTPS links", async t => {
  const url = "https://merchant.test/pay/" + "a".repeat(64);
  const branded = "https://pay.wenaya.example/p/" + "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopq";
  process.env.NEXT_PUBLIC_PAYMENTS_PUBLIC_URL = "https://merchant.test";
  process.env.NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL = "https://pay.wenaya.example";
  t.after(() => {
    delete process.env.NEXT_PUBLIC_PAYMENTS_PUBLIC_URL;
    delete process.env.NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL;
    delete globalThis.window;
  });
  const seen = [];
  globalThis.window = { location: { assign: value => seen.push(value) } };
  let fixture = url;
  t.mock.method(globalThis, "fetch", async (path, options) => {
    assert.equal(path, "/api/payments/checkout");
    const body = JSON.parse(options.body);
    assert.deepEqual(body, {kind: "group", id: 32, key: body.key});
    assert.equal(body.key.length, 36);
    return Response.json({ url: fixture });
  });
  for (const value of ["javascript:void(0)", url + "?tracking", url.replace("https:", "http:"), "https://merchant.test/paid",
      "https://unconfigured.example/pay/" + "a".repeat(64), "https://pay.wenaya.example/pay/" + "a".repeat(64)]) {
    assert.throws(() => openCheckout(value));
  }
  await startCheckout("group", 32);
  fixture = branded;
  await startCheckout("group", 32);
  assert.deepEqual(seen, [url, branded]);
});
