"use client";

import { useEffect } from "react";

/** Pauses decorative motion while the tab is in the background. */
export function MotionGuard() {
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => {
      root.toggleAttribute("data-page-hidden", document.hidden);
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      root.removeAttribute("data-page-hidden");
    };
  }, []);

  return null;
}
