"use client";

import { useEffect, useState } from "react";
import { event } from "@/config/event";
import { remainingUntil, zonedLocalToUtcMs, type Remaining } from "@/lib/time";

const targetMs = zonedLocalToUtcMs(event.countdown);

const units = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
] as const;

function pad(value: number): string {
  return value.toString().padStart(2, "0");
}

function announcement(remaining: Remaining): string {
  const lead = `Countdown to ${event.dateLabel} in ${event.countdownCaption}.`;
  if (remaining.done) return `${lead} The start time has arrived.`;
  return `${lead} ${remaining.days} days, ${remaining.hours} hours, and ${remaining.minutes} minutes.`;
}

const initialAnnouncement = `Countdown to ${event.dateLabel} in ${event.countdownCaption}.`;

export function Countdown() {
  const [remaining, setRemaining] = useState<Remaining | null>(null);
  const [liveText, setLiveText] = useState(initialAnnouncement);

  useEffect(() => {
    const update = () => {
      const next = remainingUntil(targetMs, Date.now());
      setRemaining(next);
      setLiveText(announcement(next));
    };
    update();
    const delay = 60_000 - (Date.now() % 60_000);
    let interval = 0;
    const timeout = window.setTimeout(() => {
      update();
      interval = window.setInterval(update, 60_000);
    }, delay);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-sm">
      <p aria-live="polite" className="sr-only">
        {liveText}
      </p>
      {remaining?.done ? (
        <p className="text-center font-display text-3xl text-ivory italic">
          The start time has arrived.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {units.map((unit) => (
            <div
              key={unit.key}
              className="border border-gold/40 bg-black/15 px-1 py-3 text-center"
            >
              <span className="block font-display text-3xl leading-none text-ivory tabular-nums sm:text-4xl">
                {remaining ? pad(remaining[unit.key]) : "––"}
              </span>
              <span className="mt-2 block text-[0.62rem] tracking-[0.18em] text-gold uppercase">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}
      <p className="mt-3 text-center text-[0.65rem] tracking-[0.24em] text-ivory-dim uppercase">
        {event.countdownCaption}
      </p>
    </div>
  );
}
