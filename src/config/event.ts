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

export type Credit = {
  role: string;
  name: string;
  /** When set, this credit also appears on that What to expect card. */
  cardId?: ExpectCard["id"];
};

export type PartyGame = {
  name: string;
  howToPlay: string;
  /** Optional label such as "Later in the night". Leave unset when no time is known. */
  when?: string;
};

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
  credits: Credit[];
  /** Set false to hide the Games nav link and section. */
  showGames: boolean;
  gamesNote: string;
  games: PartyGame[];
  /** Set false to hide the Lookbook nav link and section. */
  showLookbook: boolean;
  lookbookIntro: string;
  lookbookDo: string[];
  lookbookSkip: string[];
  lookbook: LookbookGroup[];
  gallery: GalleryPhoto[];
  galleryEmpty: string;
  galleryEmptyNote: string;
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
  credits: [
    { role: "Food", name: "Jeremy", cardId: "food" },
    { role: "Desserts", name: "Chris", cardId: "desserts" },
    { role: "Decorations", name: "Tami" },
  ],
  showLookbook: true,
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
};
