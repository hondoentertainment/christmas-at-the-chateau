import assert from "node:assert/strict";
import test from "node:test";
import { games, photoBooth } from "../config/party-games.ts";

test("the candy cane games match the complete print packet signs", () => {
  const hang = games[0];
  const twirl = games[1];
  assert.equal(hang.name, "Candy Cane Hang Game");
  assert.equal(hang.players, "2 - 10 players");
  assert.equal(hang.summary, "2–10 players · knock off other canes");
  assert.equal(
    hang.steps[0],
    "Each player hangs one candy cane on their hands or fingers(s) without gripping it, then puts their other hand behind their back. The hand with the candy cane needs to stay parallel to the floor.",
  );
  assert.equal(
    hang.steps[1],
    "When one players calls “go”, everyone moves around the taped-in game space and tries to tap or bump opponents candy canes to knock them off while keeping theirs on.",
  );
  assert.equal(
    hang.elimination,
    "You’re out if: your arm and hand aren’t parallel, your cane falls, your other hand isn’t behind your back, you run, you hurt someone, or if you grab / pinch any candy cane. Once your out, step outside the taped-in area.",
  );

  assert.equal(twirl.name, "Candy Cane Twirl Game");
  assert.equal(twirl.players, "2 - 40 players");
  assert.equal(twirl.summary, "2–40 players · keep your cane twirling");
  assert.equal(
    twirl.steps[0],
    "Each player hangs one candy cane on their finger or fingers without gripping it, then puts their other hand behind their back.",
  );
  assert.equal(
    twirl.steps[1],
    "When one players calls “go”, everyone starts twirling their candy cane on their finger(s).",
  );
  assert.equal(
    twirl.elimination,
    "You’re out if: your cane stops twirling, your cane falls, your other hand isn’t behind your back, or if you bump/touch other players. Once your out, sit on the floor so everyone can laugh at you.",
  );
});

test("photo booth directions match the complete print packet signs", () => {
  assert.equal(photoBooth.title, "Photo Booth Directions");
  assert.equal(photoBooth.intro, "Either use your phone, OR");
  assert.equal(photoBooth.propsTitle, "Photo Booth Props!");
  assert.equal(photoBooth.propsNote, "Please return props in the bin.");
  assert.equal(photoBooth.variants.length, 2);
  assert.deepEqual(photoBooth.variants[0].steps, [
    "Turn camera on (small button on middle-rightish top).",
    "Hold down the big shutter button (top rightish). You may have to do this a few times for it to focus.",
    "When you hear the quick beeping or see the green light flash, you have 10 seconds to get in the photo.",
    "Turn off the camera (small button middle-rightish top).",
    "Your pictures will be posted on Partiful tomorrow.",
  ]);
  assert.deepEqual(photoBooth.variants[1].steps, [
    "Turn on camera on top.",
    "Hit ‘Func Set’ in the back.",
    "It’s not a touchscreen. Use the doughnut to toggle down to timer off’.",
    "Toggle down to the 10.",
    "Hit Func Set again.",
    "Push big black button on top.",
    "You have 10 seconds to get in the picture.",
    "Your picture will be posted on Partiful tomorrow.",
  ]);
  const names = games.map((game) => game.name).join(" ");
  assert.doesNotMatch(names, /Name That Christmas Tune|Holiday movie trivia|scavenger|Finish the carol/i);
});

test("the games tab does not include a best-dressed vote", async () => {
  const mod = await import("../config/party-games.ts");
  assert.equal("bestDressed" in mod, false);
  const blob = JSON.stringify(mod);
  assert.doesNotMatch(blob, /best-?dress/i);
});

test("photo booth variants keep their packet labels for the tabs", () => {
  assert.equal(photoBooth.variants[0].guideLabel, "Hold shutter");
  assert.equal(photoBooth.variants[1].guideLabel, "Rear Func Set");
});
