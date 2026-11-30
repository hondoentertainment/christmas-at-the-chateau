import assert from "node:assert/strict";
import test from "node:test";
import { event } from "../config/event.ts";
import {
  INVITE_LINK_COMING_SOON,
  TIME_COMING_SOON,
  displayTime,
  isUnfilled,
  partifulHref,
  siteDescription,
} from "./event-display.ts";

test("empty time reads as coming soon", () => {
  assert.equal(displayTime(""), TIME_COMING_SOON);
  assert.equal(displayTime("   "), TIME_COMING_SOON);
  assert.equal(displayTime("7:00 PM"), "7:00 PM");
});

test("TBD notes stay marked as unfilled", () => {
  assert.equal(isUnfilled("TBD"), true);
  assert.equal(isUnfilled("tbd — add later"), true);
  assert.equal(isUnfilled(""), true);
  assert.equal(isUnfilled("Festive, no theme beyond that"), false);
});

test("Partiful URL is a link only when it is a full http(s) URL", () => {
  assert.equal(partifulHref(""), null);
  assert.equal(partifulHref("   "), null);
  assert.equal(partifulHref("not a url"), null);
  assert.equal(partifulHref("javascript:alert(1)"), null);
  assert.equal(partifulHref("partiful.com/e/example"), null);
  assert.equal(
    partifulHref("https://partiful.com/e/example"),
    "https://partiful.com/e/example",
  );
});

test("the shipped config does not invent a time, room, or invite link", () => {
  assert.equal(event.time, "");
  assert.equal(event.room, "");
  assert.equal(event.partifulUrl, "");
  assert.equal(partifulHref(event.partifulUrl), null);
  assert.equal(displayTime(event.time), TIME_COMING_SOON);
  assert.equal(INVITE_LINK_COMING_SOON, "Invite link coming soon");
  assert.equal(event.countdown.timeZone, "America/Los_Angeles");
  assert.equal(event.countdown.year, 2026);
  assert.equal(event.countdown.month, 12);
  assert.equal(event.countdown.day, 5);
  assert.match(siteDescription(event), /Time coming soon/);
  assert.match(siteDescription(event), /Greenlake Village, Seattle/);
  assert.doesNotMatch(siteDescription(event), /unit|room|guest name/i);
  assert.equal(isUnfilled(event.dressCode), false);
  assert.equal(isUnfilled(event.activities), false);
  assert.doesNotMatch(
    `${event.dressCode} ${event.activities} ${event.adultsOnlyNote}`,
    /TBD|to be filled in/i,
  );
  assert.match(event.dressCode, /Festive cocktail attire/);
  assert.match(event.activities, /photo booth/);
  assert.match(event.adultsOnlyNote, /children and pets/);
  assert.equal(event.addressLine, "427 NE 72nd St, Seattle, WA 98115");
  assert.equal(event.gallery.length, 0);
  assert.equal(
    event.galleryEmpty,
    "Photos from the night will appear here after December 5",
  );
  assert.equal(event.expectCards.length, 6);
});
