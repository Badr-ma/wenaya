import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";
import vm from "node:vm";
import { mockHttp } from "./helpers/mock-http.mjs";

process.env.WENAYA_API_URL = "https://booking.example.test";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const source = fs.readFileSync(new URL("../src/app/api/group-sessions/booking/route.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
const nextServer = require("next/server");
const dependencies = new Map([["next/server", nextServer]]);
for (const [, name] of source.matchAll(/from "(@\/[^"]+)";/g)) {
  dependencies.set(name, await import(name));
}
const context = {
  exports: {},
  require: (name) => dependencies.get(name),
  Headers,
  AbortSignal,
  console,
};
vm.runInNewContext(outputText, context);

const date = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
const classEvent = {
  id: 101, format: "class", event_status: "active", event_date: date, event_time: "18:00:00",
  capacity: 12, nbr_of_participants: 0, children: [],
};
const workshop = {
  ...classEvent, id: 201, format: "workshop", registration_open: true,
  sessions: [{ id: 301, date, start_time: "09:00", end_time: "12:00" }],
};
const recurring = { ...classEvent, id: 401, children: [{ ...classEvent, id: 402, parent: 401 }] };

test("booking route submits the parent for a standalone class or whole workshop and the child for a recurring class", async (t) => {
  const joins = [];
  mockHttp(t, async (url, request) => {
    const { origin, pathname } = new URL(url);
    assert.equal(origin, "https://booking.example.test");
    if (pathname === "/api/v1/getCustomerInformations") return Response.json({ id: 42 });
    if (pathname === "/api/v1/getAppointmentsGroupsWithPagination") {
      return Response.json({
        error: false,
        data: { current_page: 1, last_page: 1, per_page: 3, total: 3, data: [classEvent, workshop, recurring], links: [] },
      });
    }
    assert.equal(pathname, "/api/v1/joinCustomerToGroupAppointment");
    assert.equal(request.method, "POST");
    joins.push(JSON.parse(request.body));
    return Response.json({ error: false });
  });

  const book = (sessionId, slotId, time) => context.exports.POST(new nextServer.NextRequest(
    "http://localhost/api/group-sessions/booking",
    { method: "POST", body: JSON.stringify({ sessionId, slotId, date, time }) },
  ));
  for (const [sessionId, slotId, time] of [[101, 101, "18:00"], [201, 201, "09:00"], [401, 402, "18:00"]]) {
    const response = await book(sessionId, slotId, time);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).success, true);
  }
  assert.equal((await book(201, 301, "09:00")).status, 400);
  assert.equal((await book(201, 201, "10:00")).status, 400);
  assert.equal((await book(401, 401, "18:00")).status, 400);
  assert.deepEqual(joins.map(({ event }) => event), [101, 201, 402]);
  for (const { participants } of joins) {
    assert.equal(participants.length, 1);
    assert.equal(participants[0].id, 42);
    assert.equal(participants[0].paid, 0);
  }
});
