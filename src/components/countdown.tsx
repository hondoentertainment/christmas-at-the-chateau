"use client";

import { useEffect, useState } from "react";
import { event } from "@/config/event";
import { remainingUntil, zonedLocalToUtcMs, type Remaining } from "@/lib/time";

const targetMs = zonedLocalToUtcMs(event.countdown);

const units = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
] as const;

function pad(value: number): string {
  return value.toString().padStart(2, "0");
}

export function Countdown() {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(remainingUntil(targetMs, Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mx-auto w-full max-w-md">
      <p className="sr-only">
        Countdown to {event.dateLabel} in {event.countdownCaption}.
        {remaining
          ? remaining.done
            ? " The start time has arrived."
            : ` ${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds.`
          : " Loading."}
      </p>
      {remaining?.done ? (
        <p className="text-center font-display text-3xl italic text-ivory">
          The start time has arrived.
        </p>
      ) : (
        <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-hidden="true">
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
