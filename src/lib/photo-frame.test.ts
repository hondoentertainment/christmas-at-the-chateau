import assert from "node:assert/strict";
import test from "node:test";
import { coverCrop, fitFontSize, frameFileName, frameLayout, shotsFor, type Box } from "./photo-frame.ts";

const wide = { width: 1600, height: 1200 };
const tall = { width: 1200, height: 1600 };

function inside(box: Box, width: number, height: number) {
  return box.x >= 0 && box.y >= 0 && box.x + box.width <= width && box.y + box.height <= height;
}

test("a strip stacks its photos without overlap, above the words", () => {
  const layout = frameLayout("strip", Array(shotsFor.strip).fill(tall));
  assert.equal(layout.photos.length, 3);
  assert.ok(layout.crest.y + layout.crest.height <= layout.photos[0].y);
  for (const [index, box] of layout.photos.entries()) {
    assert.ok(inside(box, layout.width, layout.height));
    const below = layout.photos[index + 1]?.y ?? layout.textY;
    assert.ok(box.y + box.height < below);
  }
});

test("a strip made from fewer photos is shorter, not gappy", () => {
  assert.ok(frameLayout("strip", [wide, wide]).height < frameLayout("strip", [wide, wide, wide]).height);
});

test("a postcard turns to suit the photo", () => {
  const across = frameLayout("postcard", [wide]);
  const upright = frameLayout("postcard", [tall]);
  assert.ok(across.width > across.height);
  assert.ok(upright.height > upright.width);
  assert.ok(across.photos[0].y + across.photos[0].height <= across.textY);
});

test("photos fill their box from the middle and are never stretched", () => {
  const box = { width: 900, height: 675 };
  for (const source of [wide, tall, { width: 1000, height: 1000 }]) {
    const crop = coverCrop(source, box);
    assert.ok(inside(crop, source.width + 0.001, source.height + 0.001));
    assert.ok(Math.abs(crop.width / crop.height - box.width / box.height) < 0.001);
    assert.ok(Math.abs(crop.x * 2 + crop.width - source.width) < 0.001);
  }
});

test("long words shrink to fit and short ones keep their size", () => {
  assert.equal(fitFontSize(500, 80, 900), 80);
  assert.equal(fitFontSize(1800, 80, 900), 40);
});

test("the saved file is named after the party", () => {
  assert.equal(
    frameFileName("Christmas at the Chateau Holiday Party", "strip"),
    "christmas-at-the-chateau-holiday-party-strip.jpg",
  );
  assert.equal(frameFileName("!!", "postcard"), "party-postcard.jpg");
});
