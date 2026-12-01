/**
 * Party Games (and the best-dressed vote) unlock at the start of the party
 * date in Pacific time: Saturday, December 5, 2026, 00:00 America/Los_Angeles,
 * which is 2026-12-05T08:00:00Z.
 *
 * The /games page is rendered dynamically on the server (see `connection()` in
 * the route). After this instant, the next request receives the unlocked page
 * with no redeploy. Overrides are ignored when VERCEL_ENV or VERCEL_TARGET is
 * production, so production guests cannot see the content early.
 */
export const GAMES_UNLOCK_AT = "2026-12-05T08:00:00.000Z";

/** Guest-facing unlock line. Matches midnight Pacific on Saturday, Dec 5. */
export const GAMES_UNLOCK_LABEL =
  "Unlocks Saturday, Dec 5, at midnight PT";

export const GAMES_UNLOCK_MS = Date.parse(GAMES_UNLOCK_AT);

export function allowGamesUnlockOverride(
  env: NodeJS.Dict<string> = process.env,
): boolean {
  if (env.VERCEL_ENV === "production") return false;
  if (env.VERCEL_TARGET === "production") return false;
  return true;
}

/**
 * Optional preview/dev override. Honored only when
 * {@link allowGamesUnlockOverride} is true.
 *
 * - Env: `GAMES_UNLOCK_MODE=unlocked` or `locked`
 * - Query: `/games?games=unlock` or `/games?games=lock`
 */
export function resolveGamesUnlock(options?: {
  now?: number;
  env?: NodeJS.Dict<string>;
  override?: string | null;
}): boolean {
  const env = options?.env ?? process.env;
  if (allowGamesUnlockOverride(env)) {
    const mode = (options?.override ?? env.GAMES_UNLOCK_MODE ?? "")
      .trim()
      .toLowerCase();
    if (mode === "unlocked" || mode === "unlock") return true;
    if (mode === "locked" || mode === "lock") return false;
  }

  const now = options?.now ?? Date.now();
  return now >= GAMES_UNLOCK_MS;
}
