import assert from "node:assert/strict";
import test from "node:test";
import { event } from "../config/event.ts";
import { buildIcs } from "./calendar.ts";

function unfold(ics: string): string {
  return ics.replace(/\r\n /g, "");
}

test("the calendar is all-day on December 5 while the time is unset", () => {
  const ics = unfold(buildIcs(event));
  assert.match(ics, /DTSTART;VALUE=DATE:20261205/);
  assert.match(ics, /DTEND;VALUE=DATE:20261206/);
  assert.doesNotMatch(ics, /DTSTART:\d{8}T/);
  assert.match(ics, /427 NE 72nd St/);
  assert.match(ics, /Greenlake Village has garage entrances/);
  assert.doesNotMatch(ics, /TBD|guest name|7:00|19:00/i);
});

test("a configured time becomes a timed start and does not invent an end", () => {
  const ics = buildIcs({
    ...event,
    time: "7:30 p.m.",
    countdown: { ...event.countdown, hour: 19, minute: 30 },
  });
  assert.match(ics, /DTSTART:20261206T033000Z/);
  assert.doesNotMatch(ics, /DTEND/);
  assert.doesNotMatch(ics, /VALUE=DATE/);
});
