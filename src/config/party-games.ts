/**
 * Party games as printed in the Complete Print Packet
 * (Candy Cane Hang, Candy Cane Twirl, and photo-booth signs).
 * Rules are transcribed from the posted signs. Do not invent games or wording.
 */

export type PartyGame = {
  name: string;
  players: string;
  steps: string[];
  elimination: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  /** Optional label such as "Later in the night". Leave unset when no time is known. */
  when?: string;
};

export type PhotoBoothVariant = {
  /** Short label from the host print guide, not printed on the sign itself. */
  guideLabel: string;
  steps: string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type PhotoBooth = {
  title: string;
  intro: string;
  variants: PhotoBoothVariant[];
  propsTitle: string;
  propsNote: string;
};

export type BestDressed = {
  title: string;
  description: string;
};

/** No packet intro line; kept optional so the page can omit it. */
export const gamesNote = "";

export const games: PartyGame[] = [
  {
    name: "Candy Cane Hang Game",
    players: "2 - 10 players",
    steps: [
      "Each player hangs one candy cane on their hands or fingers(s) without gripping it, then puts their other hand behind their back. The hand with the candy cane needs to stay parallel to the floor.",
      "When one players calls “go”, everyone moves around the taped-in game space and tries to tap or bump opponents candy canes to knock them off while keeping theirs on.",
    ],
    elimination:
      "You’re out if: your arm and hand aren’t parallel, your cane falls, your other hand isn’t behind your back, you run, you hurt someone, or if you grab / pinch any candy cane. Once your out, step outside the taped-in area.",
    image: {
      src: "/games/candy-cane-hang.webp",
      alt: "Correct: a candy cane hanging from a hand held parallel to the floor. Incorrect: a hand held upright, marked with a red X.",
      width: 1257,
      height: 429,
    },
  },
  {
    name: "Candy Cane Twirl Game",
    players: "2 - 40 players",
    steps: [
      "Each player hangs one candy cane on their finger or fingers without gripping it, then puts their other hand behind their back.",
      "When one players calls “go”, everyone starts twirling their candy cane on their finger(s).",
    ],
    elimination:
      "You’re out if: your cane stops twirling, your cane falls, your other hand isn’t behind your back, or if you bump/touch other players. Once your out, sit on the floor so everyone can laugh at you.",
    image: {
      src: "/games/candy-cane-twirl.webp",
      alt: "Guests twirling candy canes on their fingers.",
      width: 867,
      height: 495,
    },
  },
];

export const photoBooth: PhotoBooth = {
  title: "Photo Booth Directions",
  intro: "Either use your phone, OR",
  variants: [
    {
      guideLabel: "Hold shutter",
      steps: [
        "Turn camera on (small button on middle-rightish top).",
        "Hold down the big shutter button (top rightish). You may have to do this a few times for it to focus.",
        "When you hear the quick beeping or see the green light flash, you have 10 seconds to get in the photo.",
        "Turn off the camera (small button middle-rightish top).",
        "Your pictures will be posted on Partiful tomorrow.",
      ],
      image: {
        src: "/games/photo-booth-shutter.webp",
        alt: "Two photos of the booth camera from above, with arrows to the power button and the shutter.",
        width: 1505,
        height: 551,
      },
    },
    {
      guideLabel: "Rear Func Set",
      steps: [
        "Turn on camera on top.",
        "Hit ‘Func Set’ in the back.",
        "It’s not a touchscreen. Use the doughnut to toggle down to timer off’.",
        "Toggle down to the 10.",
        "Hit Func Set again.",
        "Push big black button on top.",
        "You have 10 seconds to get in the picture.",
        "Your picture will be posted on Partiful tomorrow.",
      ],
    },
  ],
  propsTitle: "Photo Booth Props!",
  propsNote: "Please return props in the bin.",
};

export const bestDressed: BestDressed = {
  title: "Best-dressed vote",
  description:
    "A show of hands for festive cocktail attire: suit jackets and dressy holiday wear, not tuxedos or full formalwear.",
};
