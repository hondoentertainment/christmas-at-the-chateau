import Image from "next/image";
import { themeCardClass } from "@/components/theme-ornaments";
import { cn } from "@/lib/utils";
import type { LookbookGroup, LookbookLook, LookbookSwatch } from "@/config/event";

export function Lookbook({
  intro,
  groups,
  dos,
  skips,
}: {
  intro: string;
  groups: LookbookGroup[];
  dos: string[];
  skips: string[];
}) {
  return (
    <div>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-ivory-dim">
        {intro}
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <GuideList title="Do" items={dos} />
        <GuideList title="Skip" items={skips} />
      </div>
      <div className="mt-10 space-y-10">
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className="text-center font-display text-3xl text-ivory italic">
              {group.label}
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {group.looks.map((look) => (
                <li
                  key={look.title}
                  className={cn("p-4 text-left", themeCardClass)}
                >
                  <LookArt look={look} />
                  <h4 className="mt-4 font-display text-2xl leading-tight text-ivory italic">
                    {look.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ivory">
                    {look.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function GuideList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className={cn("p-4", themeCardClass)}>
      <h3 className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
        {title}
      </h3>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ivory">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function LookArt({ look }: { look: LookbookLook }) {
  return (
    <div>
      <div className="overflow-hidden border border-gold/25 bg-evergreen/70">
        <Image
          src={look.image}
          alt={look.imageAlt}
          width={900}
          height={1200}
          className="aspect-[3/4] h-auto w-full object-cover"
          sizes="(min-width: 640px) 22rem, calc(100vw - 4rem)"
        />
      </div>
      <Swatches swatches={look.swatches} />
    </div>
  );
}

function Swatches({ swatches }: { swatches: LookbookSwatch[] }) {
  return (
    <ul
      className="mt-3 flex flex-wrap gap-2"
      aria-label="Color ideas"
    >
      {swatches.map((swatch) => (
        <li key={swatch.name} className="text-center">
          <span
            className="mx-auto block size-6 border border-gold/50"
            style={{ backgroundColor: swatch.hex }}
            aria-hidden="true"
          />
          <span className="mt-1 block text-[0.62rem] tracking-wide text-ivory-dim">
            {swatch.name}
          </span>
        </li>
      ))}
    </ul>
  );
}
