import { test } from "node:test";
import assert from "node:assert/strict";
import { getClinicStats } from "@/lib/clinic-stats-api";

function setStatsEnv(t, { apiKey = "", endpoint = "" } = {}) {
  const previous = {
    key: process.env.GMB_CLUB_API_KEY,
    endpoint: process.env.CLINIC_STATS_API_URL,
  };
  process.env.GMB_CLUB_API_KEY = apiKey;
  process.env.CLINIC_STATS_API_URL = endpoint;
  t.after(() => {
    if (previous.key === undefined) delete process.env.GMB_CLUB_API_KEY;
    else process.env.GMB_CLUB_API_KEY = previous.key;
    if (previous.endpoint === undefined) delete process.env.CLINIC_STATS_API_URL;
    else process.env.CLINIC_STATS_API_URL = previous.endpoint;
  });
}

test("clinic stats stay unavailable when no live source is configured", async (t) => {
  setStatsEnv(t);
  assert.equal(await getClinicStats(), null);
});

test("a live GMB Club summary supplies the published rating and review count", async (t) => {
  setStatsEnv(t, { apiKey: "test-key" });
  t.mock.method(globalThis, "fetch", async (input) => {
    assert.match(String(input), /reviews\/summary/);
    return Response.json({ average_rating: 4.9, total_reviews: 217 });
  });
  assert.deepEqual(await getClinicStats(), { rating: 4.9, reviewCount: 217 });
});

test("a live summary outage does not replace current figures with hardcoded values", async (t) => {
  setStatsEnv(t, { apiKey: "test-key" });
  t.mock.method(globalThis, "fetch", async () => new Response("unavailable", { status: 503 }));
  assert.equal(await getClinicStats(), null);
});
