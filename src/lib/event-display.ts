import type { EventDetails } from "@/config/event";

export const TIME_COMING_SOON = "Time coming soon";
export const INVITE_LINK_COMING_SOON = "Invite link coming soon";

export function displayTime(time: string): string {
  const trimmed = time.trim();
  return trimmed.length > 0 ? trimmed : TIME_COMING_SOON;
}

/** True when a what-to-expect note is still a placeholder. */
export function isUnfilled(value: string): boolean {
  const trimmed = value.trim().toLowerCase();
  return (
    trimmed.length === 0 ||
    trimmed === "tbd" ||
    trimmed.startsWith("tbd ") ||
    trimmed.startsWith("tbd—") ||
    trimmed.startsWith("tbd–") ||
    trimmed.startsWith("tbd-") ||
    trimmed.startsWith("tbd:")
  );
}

/**
 * A Partiful link is used only when the config holds a full http(s) URL.
 * Anything else stays on the coming-soon line so the page never ships a
 * broken or unsafe href.
 */
export function partifulHref(url: string): string | null {
  const trimmed = url.trim();
  if (trimmed.length === 0) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function faqItems(
  details: EventDetails,
): { question: string; answer: string }[] {
  const href = partifulHref(details.partifulUrl);
  const rsvp = href
    ? `RSVP through Partiful at ${href}`
    : `RSVP through Partiful. ${INVITE_LINK_COMING_SOON}`;

  return [
    { question: "What should I wear?", answer: details.dressCode },
    {
      question: "Can I bring children or pets?",
      answer: `${details.adultsOnlyLabel}. ${details.adultsOnlyNote}`,
    },
    { question: "How do I RSVP?", answer: rsvp },
    { question: "Where do I park?", answer: details.parkingNote },
  ];
}

export function siteDescription(details: EventDetails): string {
  const time = details.time.trim();
  const when = time
    ? `${details.dateLabel}, ${time}`
    : `${details.dateLabel}. ${TIME_COMING_SOON}`;
  return `${when} · ${details.locationName}, ${details.locationCity}.`;
}
