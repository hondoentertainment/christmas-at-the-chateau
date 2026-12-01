"use client";

import { Button } from "@/components/ui/button";
import { event } from "@/config/event";
import { siteDescription } from "@/lib/event-display";
import { Share2 } from "lucide-react";
import { useState } from "react";

export function ShareButton() {
  const [notice, setNotice] = useState("");

  async function share() {
    const url = window.location.href;
    const payload = {
      title: event.title,
      text: siteDescription(event),
      url,
    };

    if (typeof navigator.share === "function") {
      try {
        await navigator.share(payload);
        setNotice("");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setNotice("Link copied");
    } catch {
      setNotice(url);
    }
  }

  return (
    <div className="flex flex-col items-center gap-2 print:hidden">
      <Button
        type="button"
        variant="outline"
        className="h-12 rounded-none border-gold/70 bg-transparent px-5 text-[0.72rem] tracking-[0.16em] text-ivory uppercase hover:bg-gold/10"
        onClick={() => {
          void share();
        }}
      >
        <Share2 aria-hidden="true" />
        Share
      </Button>
      {notice ? (
        <p className="max-w-xs text-center text-xs break-all text-gold" role="status">
          {notice}
        </p>
      ) : null}
    </div>
  );
}
