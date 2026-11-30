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
 */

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
  guestNote: string;
};

export const event: EventDetails = {
  title: "Christmas at the chateau",
  hostLine: "Kyle's holiday party",
  dateLabel: "Saturday, December 5, 2026",
  time: "",
  countdown: {
    timeZone: "America/Los_Angeles",
    year: 2026,
    month: 12,
    day: 5,
    hour: 0,
    minute: 0,
  },
  countdownCaption: "Pacific time",
  locationName: "Greenlake Village",
  locationCity: "Seattle",
  locationArea: "Green Lake / Roosevelt area",
  addressLine: "NE 72nd St, Seattle, WA 98115",
  room: "",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Greenlake+Village+Seattle",
  mapLabel: "Map of Greenlake Village, Seattle",
  parkingNote:
    "Greenlake Village has garage entrances on NE 71st St and NE 72nd St.",
  partifulUrl: "",
  rsvpLabel: "RSVP on Partiful",
  rsvpChannel: "Through Partiful",
  activities:
    "We'll have food, drinks, music, games, a photo booth, and maybe a surprise or two.",
  dressCodeLabel: "Dress code",
  dressCode:
    "Festive cocktail attire. Suit jackets and dressy holiday wear; leave tuxedos and full formalwear at home.",
  adultsOnlyLabel: "Adults only",
  adultsOnlyNote: "Please keep children and pets at home.",
  guestNote: "About 70 guests are invited.",
};
