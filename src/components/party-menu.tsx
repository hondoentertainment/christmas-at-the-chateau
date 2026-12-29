import { MenuPrints } from "@/components/menu-prints";
import { SectionHeading } from "@/components/theme-ornaments";
import type { Credit } from "@/config/event";
import {
  menuLegend,
  menuNote,
  menuPrints,
  menuSections,
  type DietaryTag,
  type MenuLegendItem,
} from "@/config/menu";
import { cn } from "@/lib/utils";

function legendFor(tag: DietaryTag): MenuLegendItem {
  const item = menuLegend.find((entry) => entry.tag === tag);
  if (!item) {
    throw new Error(`Missing menu legend for ${tag}`);
  }
  return item;
}

function DietaryBadge({ tag }: { tag: DietaryTag }) {
  const item = legendFor(tag);
  return (
    <span
      className={cn("menu-badge", `menu-badge-${tag}`)}
      aria-label={item.meaning}
    >
      {item.label}
    </span>
  );
}

export function PartyMenu({ credits }: { credits: Credit[] }) {
  return (
    <div>
      <SectionHeading id="menu-heading" icon="expect">
        Menu
      </SectionHeading>
      <div className="mt-8 space-y-10">
        {menuSections.map((section) => {
          const credit = credits.find(
            (item) => item.cardId === section.creditCardId,
          );
          return (
            <section
              key={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="theme-card-parchment theme-card border border-gold/35 px-4 py-5 sm:px-6 sm:py-6"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3
                  id={`${section.id}-heading`}
                  className="text-[0.68rem] tracking-[0.22em] text-gold uppercase"
                >
                  {section.label}
                </h3>
                {section.when.trim() ? (
                  <p className="font-display text-base text-ivory italic sm:text-right">
                    {section.when}
                  </p>
                ) : null}
              </div>
              {credit ? (
                <p className="mt-2 text-sm text-ivory-dim">
                  {credit.role} by {credit.name}
                </p>
              ) : null}
              <ul className="mt-4 divide-y divide-gold/25">
                {section.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xl leading-tight text-ivory italic sm:text-2xl">
                        {item.name}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ivory-dim">
                        {item.description}
                      </p>
                    </div>
                    <ul className="flex shrink-0 flex-wrap gap-1.5 sm:justify-end">
                      {item.tags.map((tag) => (
                        <li key={tag}>
                          <DietaryBadge tag={tag} />
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <div className="mx-auto mt-8 max-w-xl text-center">
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {menuLegend.map((item) => (
            <li key={item.tag} className="flex items-center gap-2 text-sm text-ivory">
              <DietaryBadge tag={item.tag} />
              <span>{item.meaning}</span>
            </li>
          ))}
        </ul>
        <p className="before-party mt-4 font-display text-base text-ivory italic">
          {menuNote}
        </p>
      </div>
      <MenuPrints prints={menuPrints} />
    </div>
  );
}
