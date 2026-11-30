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
