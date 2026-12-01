import type { Credit, ExpectCard } from "@/config/event";
import { themeCardClass } from "@/components/theme-ornaments";
import { cn } from "@/lib/utils";
import {
  CakeSlice,
  Camera,
  Martini,
  PersonStanding,
  Sparkles,
  Utensils,
  type LucideIcon,
} from "lucide-react";

const icons: Record<ExpectCard["id"], LucideIcon> = {
  food: Utensils,
  desserts: CakeSlice,
  cocktails: Martini,
  dancing: PersonStanding,
  "photo-booth": Camera,
  surprise: Sparkles,
};

export function ExpectCards({
  cards,
  credits,
}: {
  cards: ExpectCard[];
  credits: Credit[];
}) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {cards.map((card) => {
        const Icon = icons[card.id];
        const credit = credits.find((item) => item.cardId === card.id);
        return (
          <li
            key={card.id}
            className={cn("px-3 py-5 text-center", themeCardClass)}
          >
            <Icon className="mx-auto size-5 text-gold" aria-hidden="true" />
            <p className="mt-3 text-sm leading-snug text-ivory">{card.label}</p>
            {credit ? (
              <p className="mt-1 text-xs text-ivory-dim">by {credit.name}</p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
