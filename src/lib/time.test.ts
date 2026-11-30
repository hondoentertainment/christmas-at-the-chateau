import assert from "node:assert/strict";
import test from "node:test";
import { remainingUntil, zonedLocalToUtcMs } from "./time.ts";

test("December 5 2026 midnight Pacific is 08:00 UTC", () => {
  const utc = zonedLocalToUtcMs({
    timeZone: "America/Los_Angeles",
    year: 2026,
    month: 12,
    day: 5,
    hour: 0,
    minute: 0,
  });
  assert.equal(new Date(utc).toISOString(), "2026-12-05T08:00:00.000Z");
});

test("a July midnight uses daylight time", () => {
  const utc = zonedLocalToUtcMs({
    timeZone: "America/Los_Angeles",
    year: 2026,
    month: 7,
    day: 5,
    hour: 0,
    minute: 0,
  });
  assert.equal(new Date(utc).toISOString(), "2026-07-05T07:00:00.000Z");
});

test("evening Pacific time lands on the next UTC date", () => {
  const utc = zonedLocalToUtcMs({
    timeZone: "America/Los_Angeles",
    year: 2026,
    month: 12,
    day: 5,
    hour: 19,
    minute: 30,
  });
  assert.equal(new Date(utc).toISOString(), "2026-12-06T03:30:00.000Z");
});

test("remaining time splits into days, hours, minutes, and seconds", () => {
  const target = Date.parse("2026-12-05T08:00:00.000Z");
  const now = target - ((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000);
  assert.deepEqual(remainingUntil(target, now), {
    done: false,
    days: 2,
    hours: 3,
    minutes: 4,
    seconds: 5,
  });
  assert.equal(remainingUntil(target, target).done, true);
  assert.equal(remainingUntil(target, target + 1000).done, true);
});
