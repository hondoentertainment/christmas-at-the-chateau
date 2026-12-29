export type ZonedClock = {
  timeZone: string;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
};

export type Remaining = {
  done: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type Civil = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
};

function civilFromInstant(utcMs: number, timeZone: string): Civil {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const mapped: Record<string, string> = {};
  for (const part of formatter.formatToParts(new Date(utcMs))) {
    if (part.type !== "literal") mapped[part.type] = part.value;
  }

  let year = Number(mapped.year);
  let month = Number(mapped.month);
  let day = Number(mapped.day);
  let hour = Number(mapped.hour);
  const minute = Number(mapped.minute);
  const second = Number(mapped.second);

  // Some ICU builds format midnight as 24:00. Roll that to the next day.
  if (hour === 24) {
    hour = 0;
    const rolled = new Date(Date.UTC(year, month - 1, day + 1));
    year = rolled.getUTCFullYear();
    month = rolled.getUTCMonth() + 1;
    day = rolled.getUTCDate();
  }

  return { year, month, day, hour, minute, second };
}

/** Convert a wall-clock time in `timeZone` to a UTC epoch millisecond. */
export function zonedLocalToUtcMs(input: ZonedClock): number {
  const localAsUtc = Date.UTC(
    input.year,
    input.month - 1,
    input.day,
    input.hour,
    input.minute,
    0,
  );

  let utc = localAsUtc;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const zoned = civilFromInstant(utc, input.timeZone);
    const zonedAsUtc = Date.UTC(
      zoned.year,
      zoned.month - 1,
      zoned.day,
      zoned.hour,
      zoned.minute,
      zoned.second,
    );
    const offset = zonedAsUtc - utc;
    const next = localAsUtc - offset;
    if (next === utc) return utc;
    utc = next;
  }

  return utc;
}

export function remainingUntil(targetMs: number, nowMs: number): Remaining {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  return {
    done: false,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/** The day as guests read it, e.g. "Saturday, December 5, 2026". */
export function longDate(day: Pick<ZonedClock, "year" | "month" | "day">): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(Date.UTC(day.year, day.month - 1, day.day));
}

/** The start with its UTC offset, e.g. "2026-12-05T18:30:00-08:00". */
export function isoStart(clock: ZonedClock): string {
  const wall = Date.UTC(clock.year, clock.month - 1, clock.day, clock.hour, clock.minute);
  const offset = Math.round((wall - zonedLocalToUtcMs(clock)) / 60_000);
  const sign = offset < 0 ? "-" : "+";
  const two = (value: number) => String(value).padStart(2, "0");
  const size = Math.abs(offset);
  return `${new Date(wall).toISOString().slice(0, 19)}${sign}${two(Math.floor(size / 60))}:${two(size % 60)}`;
}

/**
 * When the invitation turns into a thank-you: 4 a.m. the morning after.
 * No end time is printed anywhere, so this only has to be later than the party.
 */
export function partyOverMs(clock: ZonedClock): number {
  const next = new Date(Date.UTC(clock.year, clock.month - 1, clock.day + 1));
  return zonedLocalToUtcMs({
    timeZone: clock.timeZone,
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
    hour: 4,
    minute: 0,
  });
}
