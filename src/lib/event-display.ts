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

export type FaqItem = {
  question: string;
  answer: string;
  /** When set, the word "Partiful" in `answer` is the link. */
  href?: string;
  /** When set, the page may render a richer block for this answer. */
  id?: "parking" | "games";
};

export function faqItems(details: EventDetails): FaqItem[] {
  const href = partifulHref(details.partifulUrl);

  return [
    { question: "What should I wear?", answer: details.dressCode },
    {
      question: "Can I bring children or pets?",
      answer: `${details.adultsOnlyLabel}. ${details.adultsOnlyNote}`,
    },
    href
      ? { question: "How do I RSVP?", answer: "RSVP through Partiful.", href }
      : {
          question: "How do I RSVP?",
          answer: `RSVP through Partiful. ${INVITE_LINK_COMING_SOON}`,
        },
    ...(details.entranceNote.trim()
      ? [
          {
            question: "Where is the entrance?",
            answer: details.entranceNote,
          },
        ]
      : []),
    ...(details.parkingNote.trim()
      ? [
          {
            id: "parking" as const,
            question: "Where do I park?",
            answer: details.parkingNote,
          },
        ]
      : []),
    ...(details.showGames
      ? [
          {
            id: "games" as const,
            question: "Where are the party games?",
            answer:
              "Party games, icebreakers, and the photo booth directions are on the Party Games tab.",
          },
        ]
      : []),
    ...(details.photoShareLine.trim()
      ? [
          {
            question: "How do I share photos?",
            answer: details.photoShareLine,
          },
        ]
      : []),
  ];
}

export function siteDescription(details: EventDetails): string {
  const time = details.time.trim();
  const when = time
    ? `${details.dateLabel}, ${time}`
    : `${details.dateLabel}. ${TIME_COMING_SOON}`;
  return `${when} · ${details.locationName}, ${details.locationCity}. Festive cocktail attire. ${details.adultsOnlyLabel}. ${details.adultsOnlyNote}`;
}

/** Organization name from a presenter line such as "Hondo Entertainment Presents". */
export function presenterOrganization(presenter: string): string {
  return presenter.replace(/\s+Presents\s*$/i, "").trim();
}
