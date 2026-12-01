import assert from "node:assert/strict";
import test from "node:test";
import {
  GAMES_UNLOCK_MS,
  allowGamesUnlockOverride,
  resolveGamesUnlock,
} from "./games-unlock.ts";

const previewEnv = { VERCEL_ENV: "preview" };
const productionEnv = { VERCEL_ENV: "production" };
const productionTarget = { VERCEL_ENV: "preview", VERCEL_TARGET: "production" };

test("games stay locked until midnight Pacific on December 5, 2026", () => {
  assert.equal(GAMES_UNLOCK_MS, Date.parse("2026-12-05T08:00:00.000Z"));
  assert.equal(
    resolveGamesUnlock({ now: GAMES_UNLOCK_MS - 1, env: productionEnv }),
    false,
  );
  assert.equal(
    resolveGamesUnlock({ now: GAMES_UNLOCK_MS, env: productionEnv }),
    true,
  );
  assert.equal(
    resolveGamesUnlock({ now: GAMES_UNLOCK_MS + 1, env: productionEnv }),
    true,
  );
});

test("preview and local overrides can force locked or unlocked", () => {
  const before = GAMES_UNLOCK_MS - 60_000;
  const after = GAMES_UNLOCK_MS + 60_000;

  assert.equal(allowGamesUnlockOverride(previewEnv), true);
  assert.equal(allowGamesUnlockOverride({}), true);
  assert.equal(allowGamesUnlockOverride({ VERCEL_ENV: "development" }), true);

  assert.equal(
    resolveGamesUnlock({ now: before, env: previewEnv, override: "unlock" }),
    true,
  );
  assert.equal(
    resolveGamesUnlock({
      now: after,
      env: { ...previewEnv, GAMES_UNLOCK_MODE: "locked" },
    }),
    false,
  );
  assert.equal(
    resolveGamesUnlock({
      now: before,
      env: { VERCEL_ENV: "development", GAMES_UNLOCK_MODE: "unlocked" },
    }),
    true,
  );
});

test("production ignores env and query overrides", () => {
  const before = GAMES_UNLOCK_MS - 60_000;
  assert.equal(allowGamesUnlockOverride(productionEnv), false);
  assert.equal(allowGamesUnlockOverride(productionTarget), false);
  assert.equal(
    resolveGamesUnlock({
      now: before,
      env: { ...productionEnv, GAMES_UNLOCK_MODE: "unlocked" },
      override: "unlock",
    }),
    false,
  );
  assert.equal(
    resolveGamesUnlock({
      now: before,
      env: productionTarget,
      override: "unlocked",
    }),
    false,
  );
  assert.equal(
    resolveGamesUnlock({
      now: GAMES_UNLOCK_MS,
      env: { ...productionEnv, GAMES_UNLOCK_MODE: "locked" },
      override: "lock",
    }),
    true,
  );
});
