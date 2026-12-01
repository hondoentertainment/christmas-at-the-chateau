"use client";

import { useEffect } from "react";
import { GAMES_UNLOCK_MS } from "@/lib/games-unlock";

/**
 * If this locked page is left open until the unlock instant, reload so the
 * server can render the games. The client never includes the game content;
 * a reload still depends on the server-side gate.
 */
export function GamesUnlockRefresh() {
  useEffect(() => {
    const reloadIfUnlocked = () => {
      if (Date.now() >= GAMES_UNLOCK_MS) {
        window.location.reload();
      }
    };

    reloadIfUnlocked();
    const remaining = GAMES_UNLOCK_MS - Date.now();
    if (remaining <= 0) return;

    const timeout = window.setTimeout(reloadIfUnlocked, remaining);
    return () => window.clearTimeout(timeout);
  }, []);

  return null;
}
