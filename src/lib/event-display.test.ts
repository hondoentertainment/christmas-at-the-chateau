import assert from "node:assert/strict";
import test from "node:test";
import { event } from "../config/event.ts";
import { invitationNavLinks } from "./invitation-nav.ts";
import { games, gamesNote } from "../config/party-games.ts";
import {
  INVITE_LINK_COMING_SOON,
  TIME_COMING_SOON,
  displayTime,
  isUnfilled,
  partifulHref,
  faqItems,
  presenterOrganization,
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

test("the shipped config uses the Partiful invite", () => {
  assert.equal(event.time, "6:30 p.m. PT");
  assert.equal(event.room, "");
  assert.equal(
    event.partifulUrl,
    "https://partiful.com/e/GMNqMqFve1woi5W6H1qa?c=HOqqKsB4",
  );
  assert.equal(
    partifulHref(event.partifulUrl),
    "https://partiful.com/e/GMNqMqFve1woi5W6H1qa?c=HOqqKsB4",
  );
  assert.equal(displayTime(event.time), "6:30 p.m. PT");
  assert.equal(INVITE_LINK_COMING_SOON, "Invite link coming soon");
  assert.equal(event.title, "Christmas at the Chateau Holiday Party");
  assert.equal(event.countdown.timeZone, "America/Los_Angeles");
  assert.equal(event.countdown.year, 2026);
  assert.equal(event.countdown.month, 12);
  assert.equal(event.countdown.day, 5);
  assert.equal(event.countdown.hour, 18);
  assert.equal(event.countdown.minute, 30);
  assert.match(siteDescription(event), /6:30 p\.m\. PT/);
  assert.match(siteDescription(event), /Greenlake Village, Seattle/);
  assert.match(siteDescription(event), /Festive cocktail attire/);
  assert.match(siteDescription(event), /Adults only/);
  assert.match(siteDescription(event), /children and pets/);
  assert.doesNotMatch(siteDescription(event), /70 guests|unit|room|guest name/i);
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
  assert.equal(
    event.entranceNote,
    "Look for the East Building, lower entrance, right in front of Full Circle and the benches, just north of the PCC Community Markets entrance.",
  );
  assert.match(event.entranceNote, /East Building, lower entrance/);
  assert.match(event.entranceNote, /Full Circle and the benches/);
  assert.match(event.entranceNote, /just north of the PCC Community Markets entrance/);
  assert.doesNotMatch(event.entranceNote, /427|Greenlake Village/);
  assert.equal(event.gallery.length, 0);
  assert.equal(
    event.galleryEmpty,
    "Photos from the night will appear here",
  );
  assert.equal(event.expectCards.length, 6);
  assert.deepEqual(
    event.credits.map((credit) => `${credit.role} by ${credit.name}`),
    ["Food by Jeremy", "Desserts by Chris", "Decorations by Tami"],
  );
  assert.equal(event.showLookbook, true);
  assert.deepEqual(
    event.lookbook.map((group) => group.label),
    ["For him", "For her"],
  );
  assert.ok(
    event.lookbook.every(
      (group) => group.looks.length >= 3 && group.looks.length <= 4,
    ),
  );
  assert.ok(
    event.lookbook.every((group) =>
      group.looks.every(
        (look) =>
          look.image.startsWith("/lookbook/") &&
          look.image.endsWith(".webp") &&
          look.imageAlt.length > 0,
      ),
    ),
  );
  assert.ok(event.lookbookSkip.some((item) => /tuxedo/i.test(item)));
  assert.equal(event.showGames, true);
  assert.equal(gamesNote, "");
  assert.equal(games.length, 2);
  assert.deepEqual(
    games.map((game) => game.name),
    ["Candy Cane Hang Game", "Candy Cane Twirl Game"],
  );
  assert.ok(games.every((game) => !game.when));
  assert.ok(games.every((game) => !/best-?dress/i.test(game.name)));
  assert.doesNotMatch(
    games
      .map((game) => `${game.name} ${game.steps.join(" ")} ${game.elimination}`)
      .join(" "),
    /prize|team|confirmed|^\s*\d{1,2}:\d{2}/i,
  );
});

test("the entrance note appears in arrival questions", () => {
  const items = faqItems(event);
  const entrance = items.find((item) => item.question === "Where is the entrance?");
  const parking = items.find((item) => item.question === "Where do I park?");
  assert.equal(entrance?.answer, event.entranceNote);
  assert.doesNotMatch(entrance?.answer ?? "", /427 NE 72nd/);
  assert.equal(parking?.answer, event.parkingNote);
  assert.doesNotMatch(parking?.answer ?? "", /just north of the PCC/);
  assert.match(parking?.answer ?? "", /Greenlake Village covered garage/);
  assert.match(parking?.answer ?? "", /NE 71st St and NE 72nd St/);
  assert.match(parking?.answer ?? "", /first 30 minutes free/);
  assert.match(parking?.answer ?? "", /\$4\/1 hr/);
  assert.match(parking?.answer ?? "", /\$7\/2 hr/);
  assert.match(parking?.answer ?? "", /\$14\/4 hr/);
  assert.match(parking?.answer ?? "", /\$18\/6 hr/);
  assert.match(parking?.answer ?? "", /\$22\/10/);
  assert.match(parking?.answer ?? "", /Arriving after 6 p\.m\./);
  assert.match(parking?.answer ?? "", /garage attendant is listed Saturday 10 a\.m\.–6 p\.m\./);
  assert.match(parking?.answer ?? "", /2-hour paid until 8 p\.m\., then free/);
  assert.match(parking?.answer ?? "", /Saturday 10 a\.m\.–6 p\.m\./);
  assert.match(parking?.answer ?? "", /After-hours entry and exit are not posted/);
  assert.match(parking?.answer ?? "", /PCC validation covers 90 minutes with a purchase only/);
  assert.match(parking?.answer ?? "", /2-hour paid parking 8 a\.m\.–8 p\.m\. Monday–Saturday/);
  assert.match(parking?.answer ?? "", /free after 8 p\.m\./);
  assert.match(parking?.answer ?? "", /RPZ 19/);
  assert.match(parking?.answer ?? "", /weekdays only/);
  assert.match(parking?.answer ?? "", /Roosevelt Link light rail station \(6501 12th Ave NE\)/);
  assert.match(parking?.answer ?? "", /10-minute walk/);
  assert.match(parking?.answer ?? "", /Metro Route 62/);
  assert.match(parking?.answer ?? "", /NE Ravenna Blvd & Woodlawn Ave NE/);
  assert.match(parking?.answer ?? "", /Drop off on NE 72nd St near the entrance/);
  assert.match(parking?.answer ?? "", /3-minute passenger load zones/);
  assert.match(parking?.answer ?? "", /disabled parking space on Woodlawn Ave NE at NE 72nd St/);
  assert.doesNotMatch(
    `${event.entranceNote} ${event.parkingNote} ${items.map((item) => item.answer).join(" ")}`,
    /what to bring|end time|ends at/i,
  );
});

test("the games FAQ points to the Party Games tab and has no unlock gate", () => {
  const items = faqItems(event);
  const games = items.find((item) => item.question === "Where are the party games?");
  assert.equal(
    games?.answer,
    "Party games, icebreakers, and the photo booth directions are on the Party Games tab.",
  );
  assert.equal(
    items.some((item) => /unlock/i.test(item.question) || /unlock/i.test(item.answer)),
    false,
  );
  const blob = items.map((item) => `${item.question} ${item.answer}`).join(" ");
  assert.doesNotMatch(blob, /Unlocks Saturday, Dec 5, at midnight PT/);
});

test("the mobile nav uses short labels and hides an empty gallery", () => {
  const links = invitationNavLinks({
    showLookbook: event.showLookbook,
    showGames: event.showGames,
    showMenu: event.showMenu,
    showGallery: event.gallery.length > 0,
  });
  assert.deepEqual(
    links
      .filter((link) => link.shown !== "after")
      .map((link) => link.shortLabel ?? link.label),
    ["Expect", "Menu", "Directions", "Lookbook", "Games", "Booth", "FAQ"],
  );
  assert.deepEqual(
    links
      .filter((link) => link.shown !== "before")
      .map((link) => link.shortLabel ?? link.label),
    ["Menu", "Games", "Booth", "Gallery"],
  );
  const withPhotos = invitationNavLinks({
    showLookbook: true,
    showGames: true,
    showMenu: true,
    showGallery: true,
  });
  assert.ok(withPhotos.some((link) => link.label === "Gallery" && !link.shown));
});

test("the presenter line and photo hashtag ship in config", () => {
  assert.equal(event.presenter, "Hondo Entertainment Presents");
  assert.equal(presenterOrganization(event.presenter), "Hondo Entertainment");
  assert.equal(presenterOrganization(""), "");
  assert.equal(event.photoHashtag, "#christmasatchateau");
  assert.equal(
    event.photoShareLine,
    "Share your photos with #christmasatchateau",
  );
  assert.match(event.photoHashtag, /^#christmasatchateau$/);
  const share = faqItems(event).find(
    (item) => item.question === "How do I share photos?",
  );
  assert.equal(share?.answer, event.photoShareLine);
});

test("the invite does not ship a host line or host name", () => {
  const guestFacing = [
    event.presenter,
    event.title,
    event.dateLabel,
    event.time,
    event.activities,
    event.dressCode,
    event.adultsOnlyLabel,
    event.adultsOnlyNote,
    event.entranceNote,
    event.parkingNote,
    event.photoShareLine,
    siteDescription(event),
    ...faqItems(event).flatMap((item) => [item.question, item.answer]),
  ].join("\n");
  assert.doesNotMatch(guestFacing, /Kyle/);
  assert.doesNotMatch(guestFacing, /Henderson/);
  assert.doesNotMatch(guestFacing, /Hosted by/i);
  assert.doesNotMatch(siteDescription(event), /Kyle|Henderson|Hosted by/i);
});
