import type { Metadata } from "next";
import { connection } from "next/server";
import { Snow } from "@/components/snow";
import { PartyGamesPage } from "@/components/party-games-page";
import { event } from "@/config/event";
import {
  allowGamesUnlockOverride,
  GAMES_UNLOCK_LABEL,
  resolveGamesUnlock,
} from "@/lib/games-unlock";

export const metadata: Metadata = {
  title: `Party Games — ${event.title}`,
  description: `Party games and the best-dressed vote. ${GAMES_UNLOCK_LABEL}.`,
};

/** Blocking/dynamic: the lock is decided on the server at request time. */
export const instant = false;

/**
 * Rendered dynamically so the locked/unlocked state is decided on the server
 * at request time. After 2026-12-05T08:00:00Z (midnight Pacific on Dec 5),
 * the next request serves the games without a redeploy.
 */
export default async function GamesPage({
  searchParams,
}: {
  searchParams: Promise<{ games?: string }>;
}) {
  await connection();

  const params = await searchParams;
  const override = allowGamesUnlockOverride() ? (params.games ?? null) : null;
  const unlocked = resolveGamesUnlock({ override });

  return (
    <>
      <Snow />
      <PartyGamesPage unlocked={unlocked} />
    </>
  );
}
