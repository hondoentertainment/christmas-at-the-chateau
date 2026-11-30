/**
 * Every guest-facing detail for the invitation.
 *
 * Edit the values, save, and the page, the share preview, and the
 * countdown all pick up the change. Do not add guest names.
 *
 * Empty strings are intentional:
 * - time: shows "Time coming soon"
 * - partifulUrl: shows "Invite link coming soon" and is not a link
 * - room: hidden until a room is known
 *
 * The countdown uses America/Los_Angeles. hour 0 and minute 0 mean the
 * start of December 5, until a start time is known. Then set hour and
 * minute on a 24-hour clock (19 and 30 is 7:30 in the evening).
 * Leave `time` empty for an all-day calendar file. When you set `time`,
 * also set hour and minute so the countdown and the calendar match.
 *
 * Photos: put files in public/gallery/ and append to `gallery`.
 * { src: "/gallery/booth-1.jpg", alt: "Describe the photo", width: 1200, height: 1600 }
 */

export type GalleryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ExpectCard = {
  id: "food" | "desserts" | "cocktails" | "dancing" | "photo-booth" | "surprise";
  label: string;
};

export type PartyGame = {
  name: string;
  howToPlay: string;
  /** Optional label such as "Later in the night". Leave unset when no time is known. */
  when?: string;
};

export type EventDetails = {
  title: string;
  hostLine: string;
  dateLabel: string;
  time: string;
  countdown: {
    timeZone: string;
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
  };
  countdownCaption: string;
  locationName: string;
  locationCity: string;
  locationArea: string;
  addressLine: string;
  room: string;
  mapUrl: string;
  mapLabel: string;
  parkingNote: string;
  partifulUrl: string;
  rsvpLabel: string;
  rsvpChannel: string;
  activities: string;
  dressCodeLabel: string;
  dressCode: string;
  adultsOnlyLabel: string;
  adultsOnlyNote: string;
  expectCards: ExpectCard[];
  /** Set false to hide the Games nav link and section. */
  showGames: boolean;
  gamesNote: string;
  games: PartyGame[];
  gallery: GalleryPhoto[];
  galleryEmpty: string;
  galleryEmptyNote: string;
  guestNote: string;
};

export const event: EventDetails = {
  title: "Christmas at the Chateau Holiday Party",
  hostLine: "Hosted by Kyle Henderson",
  dateLabel: "Saturday, December 5, 2026",
  time: "6:30 p.m. PT",
  countdown: {
    timeZone: "America/Los_Angeles",
    year: 2026,
    month: 12,
    day: 5,
    hour: 18,
    minute: 30,
  },
  countdownCaption: "Pacific time",
  locationName: "Greenlake Village",
  locationCity: "Seattle",
  locationArea: "Green Lake / Roosevelt area",
  addressLine: "427 NE 72nd St, Seattle, WA 98115",
  room: "",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Greenlake+Village+427+NE+72nd+St+Seattle+WA+98115",
  mapLabel: "Google Maps",
  parkingNote:
    "Greenlake Village has garage entrances on NE 71st St and NE 72nd St.",
  partifulUrl: "https://partiful.com/e/GMNqMqFve1woi5W6H1qa?c=HOqqKsB4",
  rsvpLabel: "RSVP on Partiful",
  rsvpChannel: "Through Partiful",
  activities:
    "We're back with an upscale holiday party inspired by the cozy charm of a ski chateau! Join us for food, desserts, signature cocktails and mocktails, dancing, a photo booth, and more. Expect festive touches, familiar faces, and new friends as we celebrate the season together.",
  dressCodeLabel: "Dress code",
  dressCode:
    "Festive cocktail attire—think suit jackets and dressy holiday wear. Leave the tuxedos and full formalwear at home.",
  adultsOnlyLabel: "Adults only",
  adultsOnlyNote: "Please keep children and pets at home.",
  expectCards: [
    { id: "food", label: "Food" },
    { id: "desserts", label: "Desserts" },
    { id: "cocktails", label: "Signature cocktails and mocktails" },
    { id: "dancing", label: "Dancing" },
    { id: "photo-booth", label: "Photo booth" },
    { id: "surprise", label: "Maybe a surprise or two" },
  ],
  showGames: true,
  gamesNote: "Games may change on the night.",
  games: [
    {
      name: "Name That Christmas Tune",
      howToPlay:
        "A few seconds of a familiar holiday song. Anyone who knows it can call out the title. Nothing to bring.",
    },
    {
      name: "Holiday movie trivia",
      howToPlay:
        "A handful of questions about well-known holiday films, answered out loud. No quiz sheet to carry.",
    },
    {
      name: "Photo booth scavenger list",
      howToPlay:
        "A short list of festive poses posted by the photo booth. Try one if you feel like it.",
    },
    {
      name: "Best-dressed vote",
      howToPlay:
        "A show of hands for festive cocktail attire: suit jackets and dressy holiday wear, not tuxedos or full formalwear.",
    },
    {
      name: "Finish the carol line",
      howToPlay:
        "Someone starts a well-known carol line, and anyone nearby can finish it.",
    },
  ],
  gallery: [],
  galleryEmpty: "Photos from the night will appear here after December 5",
  galleryEmptyNote: "Photo booth shots will land here.",
  guestNote: "About 70 guests are invited.",
};
