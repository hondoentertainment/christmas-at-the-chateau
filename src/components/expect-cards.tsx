import type { ExpectCard } from "@/config/event";
import {
  AudioLines,
  Camera,
  Dice5,
  Sparkles,
  Utensils,
  Wine,
  type LucideIcon,
} from "lucide-react";

const icons: Record<ExpectCard["id"], LucideIcon> = {
  food: Utensils,
  drinks: Wine,
  music: AudioLines,
  games: Dice5,
  "photo-booth": Camera,
  surprise: Sparkles,
};

export function ExpectCards({ cards }: { cards: ExpectCard[] }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {cards.map((card) => {
        const Icon = icons[card.id];
        return (
          <li
            key={card.id}
            className="border border-gold/35 bg-black/15 px-3 py-5 text-center"
          >
            <Icon className="mx-auto size-5 text-gold" aria-hidden="true" />
            <p className="mt-3 text-sm leading-snug text-ivory">{card.label}</p>
          </li>
        );
      })}
    </ul>
  );
}
