import { mockHttp } from "./helpers/mock-http.mjs";
/**
 * Regression tests for the live group-session adapter
 * (`src/lib/group-sessions-active.ts` + `src/lib/group-sessions-api.ts`).
 *
 * These cover four confirmed defects only:
 *   1. Malformed / impossible `event_date` values were treated as
 *      today-or-future (lexicographic compare on a free-form string).
 *   2. `minPriceString` looked at EVERY child, including inactive/past slots,
 *      so an expired cheap slot could set the displayed price.
 *   3. A program row without a usable numeric id was coerced to `0`, producing
 *      the colliding identity `api-0`; children had the same problem.
 *   4. A malformed numeric HTML entity (`&#x110000;`, surrogate, etc.) made
 *      `String.fromCodePoint` throw and killed the whole mapping.
 *
 * The adapter swallows backend failures into `[]` outside production, so every
 * assertion inspects resolved session CONTENT — a thrown error would otherwise
 * masquerade as an empty (passing-looking) result.
 *
 * `WENAYA_API_URL` must be set before the first import: the API base URL is
 * memoized at module load.
 */
import { test } from "node:test";
import assert from "node:assert/strict";

process.env.WENAYA_API_URL = "https://api.test";

const { getActiveGroupSessions, getParentGroupBooking, resolveDetailSession } = await import("@/lib/group-sessions-active");
const { findBookableGroupChild } = await import("@/lib/group-sessions-api");

// ─── Date helpers (durable across calendar dates) ───────────────────────

function isoOffset(days) {
  const now = new Date();
  const utc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + days)
  );
  return utc.toISOString().slice(0, 10);
}

const FUTURE = isoOffset(30);
const PAST = isoOffset(-30);

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/** A future year that is NOT a leap year -> `YYYY-02-29` is an invalid date. */
function futureNonLeapDate() {
  let year = new Date().getUTCFullYear() + 1;
  while (isLeapYear(year)) year += 1;
  return `${year}-02-29`;
}

// ─── Fixtures ───────────────────────────────────────────────────────────

function child(overrides = {}) {
  return {
    id: 1,
    title: "Slot",
    description: null,
    logo: null,
    parent: 269,
    nbr_of_participants: 0,
    capacity: 12,
    event_key: "WE-GROUP",
    event_slug: "slot",
    event_date: FUTURE,
    event_time: "18:00:00",
    event_status: "active",
    price: "200",
    firstUseprice: "0",
    duration: "60",
    ...overrides,
  };
}

function program(overrides = {}) {
  return {
    id: 269,
    title: "Jiu Jitsu Kids",
    description: null,
    logo: null,
    parent: null,
    nbr_of_participants: 0,
    capacity: 12,
    event_key: "WE-GROUP",
    event_slug: "parent",
    event_date: FUTURE,
    event_time: "18:00:00",
    event_status: "active",
    price: "100",
    firstUseprice: "0",
    duration: "60",
    professional: null,
    company: null,
    children: [],
    ...overrides,
  };
}

function paginator(programs) {
  return {
    error: false,
    message: "",
    data: {
      current_page: 1,
      last_page: 1,
      per_page: 50,
      total: programs.length,
      data: programs,
      links: [],
    },
  };
}

/** Install a single-page, always-200 fetch stub for the duration of a test. */
function stubFetch(t, payload) {
  mockHttp(t, async () => {
    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  });
}

// ─── 1. Invalid dates must not count as upcoming ────────────────────────

test("excludes impossible event_date values, keeps genuinely future slots", async (t) => {
  const nextYear = new Date().getUTCFullYear() + 1;
  stubFetch(
    t,
    paginator([
      program({
        id: 269,
        children: [
          child({ id: 1, event_date: "not-a-date" }),
          child({ id: 2, event_date: `${nextYear}-13-01` }),
          child({ id: 3, event_date: futureNonLeapDate() }),
          child({ id: 4, event_date: FUTURE, price: "200" }),
        ],
      }),
    ])
  );

  const sessions = await getActiveGroupSessions("fr");

  assert.equal(sessions.length, 1, "program with one valid slot must survive");
  const session = sessions[0];
  assert.deepEqual(
    session.live.slots.map((slot) => slot.id),
    [4],
    "only the valid future child is a bookable slot"
  );
  assert.equal(session.live.nextDate, FUTURE);
  assert.equal(session.live.price, "200");
});

// ─── 2. Price must only consider active, upcoming children ──────────────

test("min price ignores expired and inactive cheap slots", async (t) => {
  stubFetch(
    t,
    paginator([
      program({
        id: 269,
        price: "100",
        children: [
          child({ id: 1, event_status: "completed", price: "50" }),
          child({ id: 2, event_date: PAST, price: "40" }),
          child({ id: 3, event_date: FUTURE, price: "300" }),
        ],
      }),
    ])
  );

  const [session] = await getActiveGroupSessions("fr");

  assert.ok(session, "program must resolve");
  assert.equal(
    session.live.price,
    "300",
    "only the active future slot's price counts (old bug picked the past '40')"
  );
});

test("falls back to the parent price when no active child carries one", async (t) => {
  stubFetch(
    t,
    paginator([
      program({
        id: 269,
        price: "100",
        children: [child({ id: 1, price: "" })],
      }),
    ])
  );

  const [session] = await getActiveGroupSessions("fr");

  assert.ok(session, "program must resolve");
  assert.equal(session.live.price, "100");
});

// ─── 3. Malformed ids must be dropped, not coerced to 0 ─────────────────

test("drops a program row whose id is not numeric", async (t) => {
  stubFetch(
    t,
    paginator([
      program({ id: "abc", children: [child({ id: 1 })] }),
      program({ id: 922, title: "Group Training", children: [child({ id: 2 })] }),
    ])
  );

  const sessions = await getActiveGroupSessions("fr");

  assert.equal(sessions.length, 1, "invalid-id row must not become api-0");
  assert.equal(sessions[0].id, "api-922");
});

test("accepts a numeric string program id", async (t) => {
  stubFetch(
    t,
    paginator([
      program({ id: "922", title: "Group Training", children: [child({ id: 2 })] }),
    ])
  );

  const sessions = await getActiveGroupSessions("fr");

  assert.equal(sessions.length, 1);
  assert.equal(sessions[0].id, "api-922");
});

test("drops a child whose id is not numeric but keeps valid siblings", async (t) => {
  stubFetch(
    t,
    paginator([
      program({
        id: 269,
        children: [child({ id: "xyz" }), child({ id: 5, price: "200" })],
      }),
    ])
  );

  const [session] = await getActiveGroupSessions("fr");

  assert.ok(session, "program must resolve");
  assert.deepEqual(
    session.live.slots.map((slot) => slot.id),
    [5]
  );
});

// ─── 4. Malformed entities must not crash the mapping ───────────────────

test("malformed numeric entities are left literal instead of throwing", async (t) => {
  stubFetch(
    t,
    paginator([
      program({
        id: 269,
        // FR locale so the decoded backend body is used (EN swaps to the
        // approved one-liner and would hide the decode path).
        description:
          "<p>Valid &#233; and bad &#x110000; and &#99999999; and &#xD800;</p>",
        children: [child({ id: 1 })],
      }),
    ])
  );

  const sessions = await getActiveGroupSessions("fr");

  assert.equal(sessions.length, 1, "mapping must complete despite bad entities");
  const { description } = sessions[0];
  assert.ok(description.includes("Valid é"), "in-range entity still decodes");
  assert.ok(
    description.includes("&#x110000;"),
    "out-of-range code point preserved literally"
  );
  assert.ok(
    description.includes("&#99999999;"),
    "out-of-range decimal preserved literally"
  );
  assert.ok(
    description.includes("&#xD800;"),
    "surrogate code point preserved literally"
  );
});

test("Jiu Jitsu Kids keeps the established URL and recurring slot IDs", async (t) => {
  stubFetch(t, paginator([program({ children: [child({ id: 81 }), child({ id: 82, event_date: isoOffset(31) })] })]));
  const session = await resolveDetailSession("jiu-jitsu-kids", "fr");
  assert.equal(session.path, "/seance-de-groupe/jiu-jitsu-kids");
  assert.deepEqual(session.live.slots.map(slot => slot.id), [81, 82]);
});

test("a multi-day workshop keeps its schedule without inventing a bookable ID", async (t) => {
  const sessions = [
    { id: 301, date: FUTURE, start_time: "09:00:00", end_time: "12:00:00" },
    { id: 302, date: isoOffset(31), start_time: "09:00:00", end_time: "17:00:00" },
    { id: 303, date: isoOffset(32), start_time: "15:30:00", end_time: "17:00:00" },
  ];
  stubFetch(t, paginator([program({
    id: 511, format: "workshop", event_slug: "comprendre-les-cerveaux-neuro-divergents",
    event_time: "09:00:00", price: 8000, sessions, registration_open: true,
    organizers: [{ first_name: "Amal", last_name: "A" }, { first_name: "Samir", last_name: "S" }],
  })]));
  const result = await resolveDetailSession("comprendre-les-cerveaux-neuro-divergents", "fr");
  assert.equal(result.path, "/seance-de-groupe/comprendre-les-cerveaux-neuro-divergents");
  assert.deepEqual(result.live.workshop.sessions, sessions);
  assert.equal(result.live.price, "8000");
  assert.equal(result.live.coach, "Amal A, Samir S");
  assert.deepEqual(result.live.slots, []);
  assert.equal(result.live.slotCount, 0);
});

test("single-day, two-day, and multi-day workshops remain one program with a complete schedule", async (t) => {
  const workshopCases = [
    ["single-day", [
      { id: 401, date: FUTURE, start_time: "09:00:00", end_time: "12:00:00" },
    ]],
    ["two-day", [
      { id: 411, date: isoOffset(1), start_time: "09:00:00", end_time: "12:00:00" },
      { id: 412, date: isoOffset(2), start_time: "13:00:00", end_time: "17:00:00" },
    ]],
    ["multi-day", [
      { id: 421, date: isoOffset(1), start_time: "09:00:00", end_time: "12:00:00" },
      { id: 422, date: isoOffset(2), start_time: "13:00:00", end_time: "17:00:00" },
      { id: 423, date: isoOffset(3), start_time: "10:00:00", end_time: "16:00:00" },
    ]],
  ];

  for (const [name, schedule] of workshopCases) {
    await t.test(name, async (st) => {
      const workshop = program({
        id: 1100 + schedule.length,
        format: "workshop",
        event_slug: `workshop-${name}`,
        price: "5000",
        sessions: schedule,
        registration_open: true,
        // Even if the API includes child records, workshop dates are not
        // individual reservations; only recurring programs use child slots.
        children: [child({ id: 1900 + schedule.length })],
      });
      stubFetch(st, paginator([workshop]));
      const localized = await resolveDetailSession(workshop.event_slug, "en");
      assert.deepEqual(localized.live.workshop.sessions, schedule);
      assert.equal(localized.live.price, "5000", "the program price is retained once");
      assert.equal(localized.live.workshop.registrationOpen, true);
      assert.deepEqual(localized.live.slots, []);
      assert.equal(localized.live.slotCount, 0);
    });
  }
});

test("workshop registration state is unknown when the API omits registration_open", async (t) => {
  const row = program({ format: "workshop", sessions: [
    { id: 431, date: FUTURE, start_time: "09:00", end_time: "12:00" },
  ] });
  delete row.registration_open;
  stubFetch(t, paginator([row]));
  const session = await resolveDetailSession(row.event_slug, "fr");
  assert.equal(session.live.workshop.registrationOpen, null);
});

test("a workshop fixture also resolves on the existing Jiu Jitsu Kids page", async (t) => {
  const schedule = [
    { id: 1, date: FUTURE, start_time: "09:00", end_time: "17:00" },
    { id: 2, date: isoOffset(31), start_time: "09:00", end_time: "17:00" },
    { id: 3, date: isoOffset(32), start_time: "09:00", end_time: "17:00" },
  ];
  stubFetch(t, paginator([program({ format: "workshop", sessions: schedule, price: "8000", registration_open: false })]));
  const session = await resolveDetailSession("jiu-jitsu-kids", "fr");
  assert.equal(session.path, "/seance-de-groupe/jiu-jitsu-kids");
  assert.deepEqual(session.live.workshop.sessions, schedule);
  assert.equal(session.live.workshop.registrationOpen, false);
  assert.deepEqual(session.live.slots, []);
});

test("a childless class uses its real parent date and time for display, never as a slot", async (t) => {
  const row = program({ id: 711, format: "class", event_date: FUTURE, event_time: "14:30:00", children: [] });
  stubFetch(t, paginator([row]));
  const [session] = await getActiveGroupSessions("fr");
  assert.ok(session);
  assert.equal(session.live.nextDate, FUTURE);
  assert.equal(session.live.nextTime, "14:30:00");
  assert.equal(session.live.slotCount, 0);
  assert.deepEqual(session.live.slots, []);
  assert.deepEqual(session.live.standalone, {
    date: FUTURE,
    time: "14:30:00",
    available: true,
    registrationOpen: null,
  });
});

test("standalone class availability requires active future parent and known remaining capacity", async (t) => {
  const standalone = (overrides = {}) => program({
    format: "class",
    event_date: FUTURE,
    event_time: "19:00:00",
    event_status: "active",
    capacity: 20,
    nbr_of_participants: 0,
    children: [],
    ...overrides,
  });
  stubFetch(t, paginator([
    standalone({ id: 721 }),
    standalone({ id: 722, event_status: "cancelled" }),
    standalone({ id: 723, event_date: PAST }),
    standalone({ id: 724, capacity: 20, nbr_of_participants: 20 }),
    standalone({ id: 725, capacity: null }),
    standalone({ id: 726, registration_open: false }),
  ]));
  const sessions = await getActiveGroupSessions("en");
  const byId = new Map(sessions.map((session) => [session.live.programId, session.live]));
  assert.equal(byId.get(721).standalone.available, true, "missing registration_open is not a closed registration");
  assert.equal(byId.has(722), false, "cancelled parent events are excluded");
  assert.equal(byId.has(723), false, "past parent dates are not active detail sessions");
  assert.equal(byId.get(724).standalone.available, false, "full parent event cannot show a booking request action");
  assert.equal(byId.get(725).standalone.available, false, "unknown capacity cannot be presented as available");
  assert.equal(byId.get(726).standalone.available, false, "explicit registration closure is respected");
  assert.ok(sessions.every((session) => session.live.slots.length === 0), "no parent ID is fabricated as a child slot");
});

test("recurring classes keep selectable child IDs and do not get standalone mode", async (t) => {
  const datedChild = child({ id: 731, parent: 730, event_date: FUTURE, event_time: "18:00:00" });
  stubFetch(t, paginator([program({ id: 730, format: "class", children: [datedChild] })]));
  const [session] = await getActiveGroupSessions("fr");
  assert.deepEqual(session.live.slots.map((slot) => slot.id), [731]);
  assert.equal(session.live.standalone, undefined);
  assert.equal(findBookableGroupChild({ ...program({ id: 730, format: "class", children: [datedChild] }) }, 731).id, 731);
});

test("missing and null children are normalized as childless schedules", async (t) => {
  for (const [name, children] of [["missing", undefined], ["null", null]]) {
    await t.test(name, async (st) => {
      const row = program({ id: name === "missing" ? 712 : 713, event_date: FUTURE, event_time: "09:00", children });
      if (children === undefined) delete row.children;
      stubFetch(st, paginator([row]));
      const [session] = await getActiveGroupSessions("en");
      assert.ok(session);
      assert.equal(session.live.nextDate, FUTURE);
      assert.deepEqual(session.live.slots, []);
    });
  }
});

test("complete workshop schedule retains past days while availability needs a future day", async (t) => {
  const schedule = [
    { id: 901, date: PAST, start_time: "09:00", end_time: "12:00" },
    { id: 902, date: FUTURE, start_time: "09:00", end_time: "12:00" },
  ];
  stubFetch(t, paginator([
    program({ id: 801, format: "workshop", sessions: schedule }),
    program({ id: 802, format: "workshop", event_status: "cancelled", sessions: schedule }),
    program({ id: 803, format: "workshop", event_slug: "expired-workshop", sessions: [schedule[0]] }),
  ]));
  const sessions = await getActiveGroupSessions("en");
  assert.equal(sessions.length, 1);
  assert.deepEqual(sessions[0].live.workshop.sessions.map((entry) => entry.id), [901, 902]);
  assert.deepEqual(sessions[0].live.slots, []);
  assert.equal(sessions[0].live.standalone, undefined);
});

test("booking uses recurring child IDs and standalone or whole-workshop parent IDs", () => {
  const childSlot = child({ id: 913 });
  const workshop = program({ id: 911, format: "workshop", registration_open: true, sessions: [
    { id: 912, date: FUTURE, start_time: "09:00", end_time: "12:00" },
  ], children: [childSlot] });
  assert.equal(findBookableGroupChild(workshop, 913), null);
  assert.equal(findBookableGroupChild(workshop, 911), null);
  assert.equal(findBookableGroupChild(workshop, 912), null);
  assert.deepEqual(getParentGroupBooking(workshop), { id: 911, date: FUTURE, time: "09:00", price: "100", capacity: 12 });
  assert.equal(getParentGroupBooking({ ...workshop, registration_open: false }), null);
  assert.equal(getParentGroupBooking({ ...workshop, nbr_of_participants: 12 }), null);
  assert.equal(getParentGroupBooking({ ...workshop, sessions: [
    { id: 916, date: PAST, start_time: "09:00", end_time: "12:00" },
    ...workshop.sessions,
  ] }), null, "registration for the full workshop closes when it starts");
  const recurring = program({ id: 914, children: [childSlot] });
  assert.equal(findBookableGroupChild(recurring, 913).id, 913);
  assert.equal(getParentGroupBooking({ ...recurring, format: "class" }), null);
  const standalone = program({ id: 915, format: "class", event_date: FUTURE, event_time: "19:00:00", children: [] });
  assert.equal(getParentGroupBooking(standalone).id, 915);
  assert.equal(getParentGroupBooking({ ...standalone, event_status: "cancelled" }), null);
});
