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
 * The date is set once, in `partyStart`. hour 0 and minute 0 mean the start
 * of the day, until a start time is known. Then set hour and
 * minute on a 24-hour clock (19 and 30 is 7:30 in the evening).
 * Leave `time` empty for an all-day calendar file. When you set `time`,
 * also set hour and minute so the countdown and the calendar match.
 *
 * Photos: put files in public/gallery/ and append to `gallery`.
 * { src: "/gallery/booth-1.jpg", alt: "Describe the photo", width: 1200, height: 1600 }
 */

import { longDate } from "../lib/time.ts";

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

export type Credit = {
  role: string;
  name: string;
  /** When set, this credit also appears on that What to expect card. */
  cardId?: ExpectCard["id"];
};

export type ParkingSection = {
  title: string;
  body: string;
};

export function formatParkingNote(sections: ParkingSection[]): string {
  return sections
    .map((section) => `${section.title}: ${section.body}`)
    .filter((line) => line.trim().length > 0)
    .join(" ");
}

export type LookbookMotif =
  | "velvet-blazer"
  | "pocket-square"
  | "knit-trousers"
  | "jacket-accent"
  | "jewel-dress"
  | "metallic"
  | "jumpsuit"
  | "separates";

export type LookbookSwatch = {
  name: string;
  hex: string;
};

export type LookbookLook = {
  title: string;
  description: string;
  motif: LookbookMotif;
  image: string;
  imageAlt: string;
  swatches: LookbookSwatch[];
};

export type LookbookGroup = {
  label: string;
  looks: LookbookLook[];
};

export type EventDetails = {
  title: string;
  /** Display line, e.g. "Hondo Entertainment Presents". */
  presenter: string;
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
  entranceNote: string;
  parkingNote: string;
  parkingSections: ParkingSection[];
  partifulUrl: string;
  rsvpLabel: string;
  rsvpChannel: string;
  activities: string;
  dressCodeLabel: string;
  dressCode: string;
  adultsOnlyLabel: string;
  adultsOnlyNote: string;
  expectCards: ExpectCard[];
  credits: Credit[];
  /** Set false to hide the Party Games tab. The list lives in party-games.ts. */
  showGames: boolean;
  /** Set false to hide the Lookbook nav link and section. */
  showLookbook: boolean;
  /** Set false to hide the Menu nav link and section. */
  showMenu: boolean;
  lookbookIntro: string;
  lookbookDo: string[];
  lookbookSkip: string[];
  lookbook: LookbookGroup[];
  gallery: GalleryPhoto[];
  galleryEmpty: string;
  galleryEmptyNote: string;
  /** Guest photo hashtag, including the leading #. */
  photoHashtag: string;
  photoShareLine: string;
  /** What guests read from the morning after the party. */
  afterHeading: string;
  afterNote: string;
};

export const parkingSections: ParkingSection[] = [
  {
    title: "Arriving after 6 p.m.",
    body: "The garage attendant is listed Saturday 10 a.m.–6 p.m. Street parking around the building is 2-hour paid until 8 p.m., then free. PCC validation covers 90 minutes with a purchase only.",
  },
  {
    title: "Garage",
    body: "Park in the Greenlake Village covered garage. Entrances are on NE 71st St and NE 72nd St. Posted rates: first 30 minutes free, then $4/1 hr, $7/2 hr, $14/4 hr, $18/6 hr, and $22/10–24 hr. An attendant is on duty Saturday 10 a.m.–6 p.m. After-hours entry and exit are not posted, so have a backup plan. PCC validation covers 90 minutes with a purchase only.",
  },
  {
    title: "Street",
    body: "Blocks around the building are 2-hour paid parking 8 a.m.–8 p.m. Monday–Saturday, and free after 8 p.m. Please read the signs. RPZ 19 blocks a few blocks east are restricted weekdays only.",
  },
  {
    title: "Transit and rides",
    body: "Roosevelt Link light rail station (6501 12th Ave NE) is about a 10-minute walk. Metro Route 62 stops at NE Ravenna Blvd & Woodlawn Ave NE. Drop off on NE 72nd St near the entrance; there are 3-minute passenger load zones there.",
  },
  {
    title: "Accessible parking",
    body: "There is a disabled parking space on Woodlawn Ave NE at NE 72nd St.",
  },
];

/**
 * When the party is. This is the only place the date is written: the page, the
 * countdown, the calendar file, the share picture and search engines all use it.
 */
const partyStart = {
  timeZone: "America/Los_Angeles",
  year: 2026,
  month: 12,
  day: 5,
  hour: 18,
  minute: 30,
};

export const event: EventDetails = {
  title: "Christmas at the Chateau Holiday Party",
  presenter: "Hondo Entertainment Presents",
  dateLabel: longDate(partyStart),
  time: "6:30 p.m. PT",
  countdown: partyStart,
  countdownCaption: "Pacific time",
  locationName: "Greenlake Village",
  locationCity: "Seattle",
  locationArea: "Green Lake / Roosevelt area",
  addressLine: "427 NE 72nd St, Seattle, WA 98115",
  room: "",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Greenlake+Village+427+NE+72nd+St+Seattle+WA+98115",
  mapLabel: "Google Maps",
  entranceNote:
    "Look for the East Building, lower entrance, right in front of Full Circle and the benches, just north of the PCC Community Markets entrance.",
  parkingSections,
  parkingNote: formatParkingNote(parkingSections),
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
  credits: [
    { role: "Food", name: "Jeremy", cardId: "food" },
    { role: "Desserts", name: "Chris", cardId: "desserts" },
    { role: "Decorations", name: "Tami" },
  ],
  showLookbook: true,
  showMenu: true,
  lookbookIntro:
    "Outfit ideas for festive cocktail attire: suit jackets and dressy holiday wear.",
  lookbookDo: [
    "Suit jackets",
    "Dressy holiday wear",
    "A festive accent, such as velvet, a jewel tone, or a little metallic",
  ],
  lookbookSkip: ["Tuxedos", "Full formalwear"],
  lookbook: [
    {
      label: "For him",
      looks: [
        {
          title: "Velvet blazer, open collar",
          description:
            "A velvet jacket worn with the collar open, in the dressy holiday range.",
          motif: "velvet-blazer",
          image: "/lookbook/velvet-blazer.webp",
          imageAlt:
            "A burgundy velvet blazer worn with an ivory shirt, collar open, at a festive chateau holiday party.",
          swatches: [
            { name: "Burgundy", hex: "#7a2433" },
            { name: "Ivory", hex: "#f6f1e6" },
          ],
        },
        {
          title: "Dark suit, festive pocket square",
          description:
            "A dark suit jacket with a festive pocket square, not a tuxedo.",
          motif: "pocket-square",
          image: "/lookbook/pocket-square.webp",
          imageAlt:
            "A dark evergreen suit jacket with a gold festive pocket square, not a tuxedo, at a festive chateau holiday party.",
          swatches: [
            { name: "Evergreen", hex: "#10241b" },
            { name: "Gold", hex: "#d4bc7d" },
          ],
        },
        {
          title: "Knit and tailored trousers",
          description: "A polished knit with tailored trousers.",
          motif: "knit-trousers",
          image: "/lookbook/knit-trousers.webp",
          imageAlt:
            "A pine-green knit worn with tailored dark trousers at a festive chateau holiday party.",
          swatches: [
            { name: "Pine", hex: "#1a3a2c" },
            { name: "Ivory", hex: "#f6f1e6" },
          ],
        },
        {
          title: "Jacket with a metallic accent",
          description:
            "A suit jacket with a small metallic accent, such as a pocket square.",
          motif: "jacket-accent",
          image: "/lookbook/jacket-accent.webp",
          imageAlt:
            "A dark evergreen suit jacket with a metallic gold pocket square and a burgundy knit at a festive chateau holiday party.",
          swatches: [
            { name: "Evergreen", hex: "#10241b" },
            { name: "Gold", hex: "#d4bc7d" },
            { name: "Burgundy", hex: "#7a2433" },
          ],
        },
      ],
    },
    {
      label: "For her",
      looks: [
        {
          title: "Jewel-tone cocktail dress",
          description: "A cocktail dress in a deep holiday color.",
          motif: "jewel-dress",
          image: "/lookbook/jewel-dress.webp",
          imageAlt:
            "A deep burgundy jewel-tone cocktail dress with gold jewelry at a festive chateau holiday party.",
          swatches: [
            { name: "Burgundy", hex: "#7a2433" },
            { name: "Pine", hex: "#1a3a2c" },
            { name: "Gold", hex: "#d4bc7d" },
          ],
        },
        {
          title: "Sequin or metallic accent",
          description:
            "Dressy holiday wear with a sequin or metallic accent, not full formalwear.",
          motif: "metallic",
          image: "/lookbook/metallic.webp",
          imageAlt:
            "A dark evergreen cocktail dress with gold sequin detailing and a gold clutch at a festive chateau holiday party.",
          swatches: [
            { name: "Evergreen", hex: "#10241b" },
            { name: "Gold", hex: "#d4bc7d" },
          ],
        },
        {
          title: "Dressy jumpsuit",
          description: "A tailored jumpsuit in a dark or jewel tone.",
          motif: "jumpsuit",
          image: "/lookbook/jumpsuit.webp",
          imageAlt:
            "A tailored burgundy jumpsuit at a festive chateau holiday party.",
          swatches: [
            { name: "Burgundy", hex: "#7a2433" },
            { name: "Ivory", hex: "#f6f1e6" },
          ],
        },
        {
          title: "Dressy separates",
          description: "A dressy top with tailored trousers or a skirt.",
          motif: "separates",
          image: "/lookbook/separates.webp",
          imageAlt:
            "An ivory dressy blouse with tailored evergreen trousers, a slim gold-accent belt, and a gold clutch at a festive chateau holiday party.",
          swatches: [
            { name: "Ivory", hex: "#f6f1e6" },
            { name: "Evergreen", hex: "#10241b" },
            { name: "Gold", hex: "#d4bc7d" },
          ],
        },
      ],
    },
  ],
  showGames: true,
  gallery: [],
  galleryEmpty: "Photos from the night will appear here",
  galleryEmptyNote: "Photo booth shots will land here.",
  photoHashtag: "#christmasatchateau",
  photoShareLine: "Share your photos with #christmasatchateau",
  afterHeading: "Thank you for coming",
  afterNote:
    "What a night at the chateau. Share your photos, look back at the menu, and watch this page for the next one.",
};
