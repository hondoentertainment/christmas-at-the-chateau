import assert from "node:assert/strict";
import test from "node:test";
import { event } from "../config/event.ts";
import { buildIcs } from "./calendar.ts";

function unfold(ics: string): string {
  return ics.replace(/\r\n /g, "");
}

test("the calendar is all-day on December 5 while the time is unset", () => {
  const ics = unfold(
    buildIcs({
      ...event,
      time: "",
      countdown: { ...event.countdown, hour: 0, minute: 0 },
    }),
  );
  assert.match(ics, /DTSTART;VALUE=DATE:20261205/);
  assert.match(ics, /DTEND;VALUE=DATE:20261206/);
  assert.doesNotMatch(ics, /DTSTART:\d{8}T/);
  assert.match(ics, /427 NE 72nd St/);
  assert.match(ics, /just north of the PCC Community Markets entrance/);
  assert.match(ics, /Greenlake Village covered garage/);
  assert.doesNotMatch(ics, /TBD|what to bring/i);
});

test("the shipped invite starts at 6:30pm Pacific and has no end", () => {
  const ics = unfold(buildIcs(event));
  assert.match(ics, /DTSTART:20261206T023000Z/);
  assert.match(ics, /LOCATION:.*just north of the PCC Community Markets entrance/);
  assert.match(ics, /DESCRIPTION:.*just north of the PCC Community Markets entrance/);
  assert.match(ics, /LOCATION:.*427 NE 72nd St/);
  assert.match(ics, /Greenlake Village covered garage/);
  assert.match(ics, /first 30 minutes free/);
  assert.match(ics, /Arriving after 6 p\.m\./);
  assert.match(ics, /garage attendant is listed Saturday 10 a\.m\.–6 p\.m\./);
  assert.match(ics, /2-hour paid until 8 p\.m\.\\, then free/);
  assert.match(ics, /PCC validation covers 90 minutes with a purchase only/);
  assert.doesNotMatch(ics, /Unlocks Saturday, Dec 5, at midnight PT/);
  assert.doesNotMatch(ics, /Games may change on the night/);
  assert.doesNotMatch(ics, /Best-dressed/i);
  assert.doesNotMatch(ics, /DTEND/);
  assert.doesNotMatch(ics, /VALUE=DATE/);
  assert.doesNotMatch(ics, /what to bring/i);
  assert.match(ics, /Share your photos with #christmasatchateau/);
  assert.doesNotMatch(ics, /Kyle|Henderson|Hosted by/i);
  const entranceLine = (ics.match(/Look for the East Building[^.]*\./) ?? [""])[0];
  assert.match(entranceLine, /Full Circle and the benches/);
  assert.match(entranceLine, /just north of the PCC Community Markets entrance/);
  assert.doesNotMatch(entranceLine, /427 NE 72nd/);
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
