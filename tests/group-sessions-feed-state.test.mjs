import { mockHttp } from "./helpers/mock-http.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fetchClientFeedPayload } from "@/lib/client-feed-recovery";
import {
  getGroupSessionsFeedView,
  groupSessionsErrorRetryDelay,
  groupSessionsFeedKey,
  GROUP_SESSIONS_MAX_ERROR_RETRIES,
  GROUP_SESSIONS_REVALIDATION_POLICY,
  revalidateGroupSessionsFeed,
} from "@/lib/group-sessions-feed-state";

globalThis.location = new URL("http://localhost/");

test("SWR revalidates on mount, focus, and network reconnect without polling", () => {
  assert.equal(GROUP_SESSIONS_REVALIDATION_POLICY.revalidateOnMount, true);
  assert.equal(GROUP_SESSIONS_REVALIDATION_POLICY.revalidateOnFocus, true);
  assert.equal(GROUP_SESSIONS_REVALIDATION_POLICY.revalidateOnReconnect, true);
  assert.equal(GROUP_SESSIONS_REVALIDATION_POLICY.refreshInterval, 0);
});

test("the group-session client hook contains no continuous polling timer", async () => {
  const source = await readFile(new URL("../src/hooks/useLiveGroupSessions.ts", import.meta.url), "utf8");
  assert.doesNotMatch(source, /setInterval|refreshInterval\s*:\s*(?!0\b)\d+/);
});

test("all surfaces share locale-specific request keys and SWR deduplication", () => {
  const listingKey = groupSessionsFeedKey("fr");
  const detailKey = groupSessionsFeedKey("fr");
  const homepageKey = groupSessionsFeedKey("fr");
  assert.equal(listingKey, detailKey);
  assert.equal(listingKey, homepageKey);
  assert.notEqual(listingKey, groupSessionsFeedKey("en"));
  assert.equal(GROUP_SESSIONS_REVALIDATION_POLICY.dedupingInterval, 5_000);
});

test("a successful booking requests revalidation of the shared locale feed", async () => {
  const requestedKeys = [];
  await revalidateGroupSessionsFeed("en", async (key) => {
    requestedKeys.push(key);
  });
  assert.deepEqual(requestedKeys, ["/api/seance-de-groupe?locale=en"]);
});

test("group-session API failures retry with capped exponential backoff", () => {
  assert.deepEqual(
    [1, 2, 3, 4, 5, 6, 7].map(groupSessionsErrorRetryDelay),
    [1_000, 2_000, 4_000, 8_000, 16_000, 30_000, 30_000],
  );
  assert.equal(GROUP_SESSIONS_MAX_ERROR_RETRIES, 8);
});

test("a temporary refresh error keeps the last successful SWR data visible", () => {
  const previous = { sessions: [{ id: "api-1", title: "Prenatal Yoga" }] };
  const view = getGroupSessionsFeedView(previous, new Error("temporary 503"));
  assert.deepEqual(view.sessions, previous.sessions);
  assert.equal(view.status, "ready");
});

test("a successful empty payload clears old data and remains a valid ready state", () => {
  const view = getGroupSessionsFeedView({ sessions: [] }, undefined);
  assert.deepEqual(view.sessions, []);
  assert.equal(view.status, "ready");
});

test("an initial API failure is distinguishable from a valid empty feed", () => {
  assert.deepEqual(getGroupSessionsFeedView(undefined, undefined), {
    sessions: [],
    status: "loading",
  });
  assert.deepEqual(getGroupSessionsFeedView(undefined, new Error("offline")), {
    sessions: [],
    status: "error",
  });
});

test("successive no-store revalidations publish creation, updates, and cancellation", async (t) => {
  const snapshots = [
    [{ id: "api-1", title: "Prenatal Yoga" }],
    [{ id: "api-1", title: "Prenatal Yoga — updated time" }],
    [],
  ];
  mockHttp(t, async (url, options) => {
    assert.equal(url, groupSessionsFeedKey("fr"));
    assert.equal(options.cache, "no-store");
    const sessions = snapshots.shift();
    assert.ok(sessions);
    return Response.json({ sessions });
  });

  let data;
  for (const expected of ["Prenatal Yoga", "Prenatal Yoga — updated time", undefined]) {
    data = await fetchClientFeedPayload(
      groupSessionsFeedKey("fr"),
      (value) => !!value && typeof value === "object" && Array.isArray(value.sessions),
    );
    const view = getGroupSessionsFeedView(data, undefined);
    assert.equal(view.sessions[0]?.title, expected);
    assert.equal(view.status, "ready");
  }
  assert.deepEqual(data.sessions, []);
});

test("a failed fresh request preserves data and a later request automatically recovers", async (t) => {
  const replies = [
    new Response(JSON.stringify({ error: "temporarily unavailable" }), { status: 503 }),
    Response.json({ sessions: [{ id: "api-2", title: "New Group Session" }] }),
  ];
  mockHttp(t, async (url, options) => {
    assert.equal(url, groupSessionsFeedKey("fr"));
    assert.equal(options.cache, "no-store");
    const response = replies.shift();
    assert.ok(response);
    return response;
  });

  const lastGoodData = { sessions: [{ id: "api-1", title: "Existing Session" }] };
  await assert.rejects(
    fetchClientFeedPayload(
      groupSessionsFeedKey("fr"),
      (value) => !!value && typeof value === "object" && Array.isArray(value.sessions),
    ),
    /Feed request failed \(503\)/,
  );
  assert.deepEqual(getGroupSessionsFeedView(lastGoodData, new Error("503")).sessions, lastGoodData.sessions);

  const recovered = await fetchClientFeedPayload(
    groupSessionsFeedKey("fr"),
    (value) => !!value && typeof value === "object" && Array.isArray(value.sessions),
  );
  assert.deepEqual(getGroupSessionsFeedView(recovered, undefined).sessions.map((session) => session.id), ["api-2"]);
});
