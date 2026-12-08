import { mockHttp } from "./helpers/mock-http.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { fetchClientFeedPayload } from "@/lib/client-feed-recovery";
import {
  createGroupSessionsFeedState,
  groupSessionsFeedReducer,
  GROUP_SESSIONS_CLIENT_REFRESH_MS,
} from "@/lib/group-sessions-feed-state";

globalThis.location = new URL("http://localhost/");

test("a temporary feed failure preserves the last good sessions", () => {
  const previous = createGroupSessionsFeedState(
    [{ id: "api-1", title: "Prenatal Yoga" }],
    false,
  );
  const next = groupSessionsFeedReducer(previous, { type: "refresh-failed" });

  assert.deepEqual(next.sessions, previous.sessions);
  assert.equal(next.status, "ready");
  assert.equal(next.hasValidSnapshot, true);
});

test("a successful empty feed removes deleted or cancelled sessions", () => {
  const previous = createGroupSessionsFeedState(
    [{ id: "api-1", title: "Prenatal Yoga" }],
    false,
  );
  const next = groupSessionsFeedReducer(previous, {
    type: "refresh-succeeded",
    sessions: [],
  });

  assert.deepEqual(next.sessions, []);
  assert.equal(next.status, "ready");
  assert.equal(next.hasValidSnapshot, true);
});

test("a successful no_data_found empty snapshot clears prior sessions", () => {
  const previous = createGroupSessionsFeedState(
    [{ id: "api-1", title: "Prenatal Yoga" }],
    false,
  );
  const cleared = groupSessionsFeedReducer(previous, {
    type: "refresh-succeeded",
    sessions: [],
  });

  assert.deepEqual(cleared.sessions, []);
  assert.equal(cleared.status, "ready");
  assert.equal(cleared.hasValidSnapshot, true);
});

test("an initial API failure remains distinguishable from a valid empty feed", () => {
  const initial = createGroupSessionsFeedState([], true);
  assert.equal(initial.status, "loading");
  const failed = groupSessionsFeedReducer(initial, { type: "refresh-failed" });
  assert.equal(failed.status, "error");
  assert.equal(failed.hasValidSnapshot, false);
});

test("active tabs refresh at a bounded 10-second interval", () => {
  assert.equal(GROUP_SESSIONS_CLIENT_REFRESH_MS, 10_000);
});

test("successive no-store feed reads publish create, update, and cancellation snapshots", async (t) => {
  const snapshots = [
    [{ id: "api-1", title: "Prenatal Yoga" }],
    [{ id: "api-1", title: "Prenatal Yoga — updated time" }],
    [],
  ];
  mockHttp(t, async (url, options) => {
    assert.equal(url, "/api/seance-de-groupe?locale=fr");
    assert.equal(options.cache, "no-store");
    const sessions = snapshots.shift();
    assert.ok(sessions);
    return Response.json({ sessions });
  });

  const isSessionsPayload = (value) =>
    !!value && typeof value === "object" && Array.isArray(value.sessions);
  let feed = createGroupSessionsFeedState([], false);
  for (const expected of ["Prenatal Yoga", "Prenatal Yoga — updated time", undefined]) {
    const payload = await fetchClientFeedPayload(
      "/api/seance-de-groupe?locale=fr",
      isSessionsPayload,
    );
    feed = groupSessionsFeedReducer(feed, {
      type: "refresh-succeeded",
      sessions: payload.sessions,
    });
    assert.equal(feed.sessions[0]?.title, expected);
  }
  assert.equal(feed.status, "ready");
  assert.deepEqual(feed.sessions, []);
});

test("a failed poll preserves the snapshot and the next successful poll recovers automatically", async (t) => {
  const replies = [
    new Response(JSON.stringify({ error: "temporarily unavailable" }), { status: 503 }),
    Response.json({ sessions: [{ id: "api-2", title: "New Group Session" }] }),
  ];
  mockHttp(t, async (url, options) => {
    assert.equal(url, "/api/seance-de-groupe?locale=fr");
    assert.equal(options.cache, "no-store");
    const response = replies.shift();
    assert.ok(response);
    return response;
  });

  let feed = createGroupSessionsFeedState(
    [{ id: "api-1", title: "Existing Session" }],
    false,
  );
  await assert.rejects(
    fetchClientFeedPayload(
      "/api/seance-de-groupe?locale=fr",
      (value) => !!value && typeof value === "object" && Array.isArray(value.sessions),
    ),
    /Feed request failed \(503\)/,
  );
  feed = groupSessionsFeedReducer(feed, { type: "refresh-failed" });
  assert.deepEqual(feed.sessions.map((session) => session.id), ["api-1"]);
  assert.equal(feed.status, "ready");

  const recovered = await fetchClientFeedPayload(
    "/api/seance-de-groupe?locale=fr",
    (value) => !!value && typeof value === "object" && Array.isArray(value.sessions),
  );
  feed = groupSessionsFeedReducer(feed, {
    type: "refresh-succeeded",
    sessions: recovered.sessions,
  });
  assert.deepEqual(feed.sessions.map((session) => session.id), ["api-2"]);
  assert.equal(feed.status, "ready");
});
