export type PartyGame = {
  name: string;
  howToPlay: string;
  /** Optional label such as "Later in the night". Leave unset when no time is known. */
  when?: string;
};

export type BestDressed = {
  title: string;
  description: string;
};

export const gamesNote = "Games may change on the night.";

export const games: PartyGame[] = [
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
    name: "Finish the carol line",
    howToPlay:
      "Someone starts a well-known carol line, and anyone nearby can finish it.",
  },
];

export const bestDressed: BestDressed = {
  title: "Best-dressed vote",
  description:
    "A show of hands for festive cocktail attire: suit jackets and dressy holiday wear, not tuxedos or full formalwear.",
};
