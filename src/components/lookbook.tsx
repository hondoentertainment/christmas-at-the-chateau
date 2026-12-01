import type { LookbookGroup, LookbookMotif, LookbookSwatch } from "@/config/event";

const motifLabel: Record<LookbookMotif, string> = {
  "velvet-blazer": "Illustrated velvet jacket with an open collar",
  "pocket-square": "Illustrated dark jacket with a pocket square",
  "knit-trousers": "Illustrated knit and tailored trousers",
  "jacket-accent": "Illustrated jacket with a metallic accent",
  "jewel-dress": "Illustrated cocktail dress",
  metallic: "Illustrated dressy piece with a metallic accent",
  jumpsuit: "Illustrated tailored jumpsuit",
  separates: "Illustrated dressy separates",
};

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
                  className="border border-gold/35 bg-black/15 p-4 text-left"
                >
                  <LookArt motif={look.motif} swatches={look.swatches} />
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
    <div className="border border-gold/35 bg-black/15 p-4">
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

function LookArt({
  motif,
  swatches,
}: {
  motif: LookbookMotif;
  swatches: LookbookSwatch[];
}) {
  return (
    <div className="flex items-end justify-between gap-3 border border-gold/25 bg-evergreen/70 p-3">
      <svg
        viewBox="0 0 88 72"
        className="h-20 w-24 shrink-0 text-ivory"
        role="img"
        aria-label={motifLabel[motif]}
      >
        <Motif motif={motif} />
      </svg>
      <ul className="flex flex-wrap justify-end gap-2" aria-label="Color ideas">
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
    </div>
  );
}

function Motif({ motif }: { motif: LookbookMotif }) {
  if (motif === "velvet-blazer") {
    return (
      <>
        <path d="M18 18h52l-8 46H26L18 18Z" fill="#7a2433" />
        <path d="M44 18 36 40h16L44 18Z" fill="#f6f1e6" />
        <path d="M18 18 30 28M70 18 58 28" stroke="#d4bc7d" fill="none" />
      </>
    );
  }
  if (motif === "pocket-square") {
    return (
      <>
        <path d="M16 16h56l-6 50H22L16 16Z" fill="#10241b" stroke="#d4bc7d" />
        <path d="M44 16v18" stroke="#f6f1e6" />
        <rect x="50" y="28" width="10" height="8" fill="#d4bc7d" />
      </>
    );
  }
  if (motif === "knit-trousers") {
    return (
      <>
        <path d="M28 12h32l-4 28H32L28 12Z" fill="#1a3a2c" />
        <path d="M32 20h24M32 26h24M32 32h24" stroke="#d4bc7d" />
        <path d="M34 40h8l-2 22h-8L34 40Zm12 0h8l2 22h-8L46 40Z" fill="#10241b" />
      </>
    );
  }
  if (motif === "jacket-accent") {
    return (
      <>
        <path d="M18 16h52l-7 48H25L18 16Z" fill="#10241b" stroke="#7a2433" />
        <path d="M44 16 38 36h12L44 16Z" fill="#f6f1e6" />
        <circle cx="58" cy="34" r="3" fill="#d4bc7d" />
        <circle cx="64" cy="40" r="2" fill="#d4bc7d" />
      </>
    );
  }
  if (motif === "jewel-dress") {
    return (
      <>
        <path d="M34 12h20l6 14-16 8-16-8 6-14Z" fill="#7a2433" />
        <path d="M28 32h32l8 32H20l8-32Z" fill="#7a2433" />
        <path d="M44 26v8" stroke="#d4bc7d" />
      </>
    );
  }
  if (motif === "metallic") {
    return (
      <>
        <path d="M30 14h28l8 48H22L30 14Z" fill="#10241b" />
        <circle cx="36" cy="28" r="2" fill="#d4bc7d" />
        <circle cx="44" cy="34" r="2" fill="#d4bc7d" />
        <circle cx="52" cy="28" r="2" fill="#d4bc7d" />
        <circle cx="40" cy="44" r="2" fill="#f6f1e6" />
        <circle cx="50" cy="46" r="2" fill="#d4bc7d" />
      </>
    );
  }
  if (motif === "jumpsuit") {
    return (
      <>
        <path d="M30 10h28l4 22H26L30 10Z" fill="#7a2433" />
        <path d="M26 32h36v8H26z" fill="#541824" />
        <path d="M28 40h14v24H26L28 40Zm18 0h14l2 24H44L46 40Z" fill="#7a2433" />
      </>
    );
  }
  return (
    <>
      <path d="M30 12h28v22H30V12Z" fill="#f6f1e6" />
      <path d="M26 36h36v8H26z" fill="#d4bc7d" />
      <path d="M28 44h14v20H26L28 44Zm18 0h14l2 20H44L46 44Z" fill="#10241b" />
    </>
  );
}
