import assert from "node:assert/strict";
import test from "node:test";
import { event } from "../config/event.ts";
import {
  isoStart,
  longDate,
  partyOverMs,
  remainingUntil,
  zonedLocalToUtcMs,
} from "./time.ts";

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

test("the date and start are spelled out from one setting", () => {
  assert.equal(longDate(event.countdown), event.dateLabel);
  assert.equal(longDate({ year: 2027, month: 12, day: 4 }), "Saturday, December 4, 2027");
  assert.equal(isoStart({ ...event.countdown, year: 2026, month: 12, day: 5, hour: 18, minute: 30 }), "2026-12-05T18:30:00-08:00");
  assert.equal(isoStart({ ...event.countdown, year: 2027, month: 7, day: 4, hour: 9, minute: 5 }), "2027-07-04T09:05:00-07:00");
});

test("the printed time matches the countdown", () => {
  if (event.time.trim() === "") return;
  const { hour, minute } = event.countdown;
  const clock = `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "a.m." : "p.m."}`;
  assert.ok(event.time.startsWith(clock), `${event.time} should start with ${clock}`);
});

test("the invitation becomes a thank-you at 4 a.m. the next morning", () => {
  const eve = { timeZone: "America/Los_Angeles", year: 2026, month: 12, day: 31, hour: 21, minute: 0 };
  assert.equal(new Date(partyOverMs(eve)).toISOString(), "2027-01-01T12:00:00.000Z");
  assert.ok(partyOverMs(event.countdown) > zonedLocalToUtcMs(event.countdown));
});
