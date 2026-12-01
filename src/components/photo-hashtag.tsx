"use client";

import { event } from "@/config/event";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

export function PhotoHashtag({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const hashtag = event.photoHashtag.trim();
  const line = event.photoShareLine.trim();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  if (!hashtag && !line) return null;

  async function copyHashtag() {
    if (!hashtag) return;
    try {
      await navigator.clipboard.writeText(hashtag);
    } catch {
      const field = document.createElement("textarea");
      field.value = hashtag;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }
    setCopied(true);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={cn("text-center", className)}>
      {line ? (
        <p
          className={cn(
            "text-pretty text-ivory",
            compact
              ? "text-sm leading-relaxed"
              : "font-display text-lg leading-snug italic sm:text-xl",
          )}
        >
          {line}
        </p>
      ) : null}
      {hashtag ? (
        <button
          type="button"
          onClick={copyHashtag}
          className="mt-3 inline-flex min-h-11 items-center border border-gold/70 bg-transparent px-4 text-sm tracking-wide text-gold hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {copied ? "Copied" : `Copy ${hashtag}`}
        </button>
      ) : null}
      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${hashtag}` : ""}
      </span>
    </div>
  );
}
