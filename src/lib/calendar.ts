import type { EventDetails } from "../config/event.ts";
import { zonedLocalToUtcMs } from "./time.ts";

function pad(value: number): string {
  return value.toString().padStart(2, "0");
}

function escapeText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r\n|\n|\r/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function foldLine(line: string): string {
  if (line.length <= 75) return line;
  const parts = [line.slice(0, 75)];
  for (let index = 75; index < line.length; index += 74) {
    parts.push(` ${line.slice(index, index + 74)}`);
  }
  return parts.join("\r\n");
}

function formatUtc(ms: number): string {
  const date = new Date(ms);
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
  );
}

/** All-day on December 5 until `time` is filled in. No end time is invented. */
export function buildIcs(details: EventDetails): string {
  const { year, month, day, hour, minute, timeZone } = details.countdown;
  const date = `${year}${pad(month)}${pad(day)}`;
  const timed = details.time.trim().length > 0;
  const stamp = formatUtc(
    zonedLocalToUtcMs({
      timeZone,
      year,
      month,
      day,
      hour: 0,
      minute: 0,
    }),
  );

  const when = timed
    ? `DTSTART:${formatUtc(
        zonedLocalToUtcMs({ timeZone, year, month, day, hour, minute }),
      )}`
    : [
        `DTSTART;VALUE=DATE:${date}`,
        `DTEND;VALUE=DATE:${nextDate(year, month, day)}`,
      ].join("\r\n");

  const location = [
    `${details.locationName}, ${details.addressLine}`,
    details.entranceNote.trim(),
  ]
    .filter((line) => line.length > 0)
    .join(". ");
  const description = [
    details.activities,
    `${details.dressCodeLabel}: ${details.dressCode}`,
    `${details.adultsOnlyLabel}. ${details.adultsOnlyNote}`,
    details.entranceNote,
    details.parkingNote,
    details.photoShareLine,
  ]
    .filter((line) => line.trim().length > 0)
    .join("\n");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Christmas at the chateau//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:christmas-at-the-chateau-${date}@greenlake-village`,
    `DTSTAMP:${stamp}`,
    `SUMMARY:${escapeText(details.title)}`,
    when,
    `LOCATION:${escapeText(location)}`,
    `DESCRIPTION:${escapeText(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return `${lines.map(foldLine).join("\r\n")}\r\n`;
}

function nextDate(year: number, month: number, day: number): string {
  const next = new Date(Date.UTC(year, month - 1, day + 1));
  return `${next.getUTCFullYear()}${pad(next.getUTCMonth() + 1)}${pad(next.getUTCDate())}`;
}
