import assert from "node:assert/strict";
import test from "node:test";
import {
  icebreakers,
  icebreakersIntro,
  icebreakersTitle,
} from "../config/icebreakers.ts";

test("there are fifteen holiday icebreaker questions", () => {
  assert.equal(icebreakersTitle, "Get to Know You");
  assert.match(icebreakersIntro, /holiday icebreakers/i);
  assert.equal(icebreakers.length, 15);
  assert.deepEqual(icebreakers, [
    "What's a holiday tradition you look forward to every year—big or small?",
    "Best gift you've ever given or received, and what made it special?",
    "Worst gift you can laugh about now? (No need to say who gave it.)",
    "What's your holiday movie hot take—a classic you could skip, or an under-the-radar favorite you'd defend?",
    "If you could only keep one holiday treat for the rest of the season, what would it be?",
    "Real tree, fake tree, or no tree—and what's your case?",
    "What's a holiday song you secretly love that makes other people groan?",
    "What's the most over-the-top decoration you've ever seen or put up?",
    "Is there a smell, food, or song that instantly feels like the holidays for you?",
    "Favorite way to spend a cold evening in—this month or any year?",
    "If you had a long winter weekend anywhere, where would you go?",
    "What's a small kindness you still remember from a past holiday season?",
    "Sweet, savory, or spicy—what's your holiday snack personality?",
    "What's something you're glad this year is ending with?",
    "If tonight had a soundtrack, what song would you add to the playlist?",
  ]);
  for (const question of icebreakers) {
    assert.ok(question.trim().length > 0);
    assert.doesNotMatch(question, /best-?dress/i);
  }
});
