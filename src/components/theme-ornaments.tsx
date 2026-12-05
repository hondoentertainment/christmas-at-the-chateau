import { cn } from "@/lib/utils";

export const themeCardClass =
  "theme-card border border-gold/35 bg-black/20";

export function Crest({ className }: { className?: string }) {
  return (
    // Decorative monogram; adjacent text carries the name.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/theme/crest.svg"
      alt=""
      aria-hidden="true"
      className={cn("h-16 w-16", className)}
    />
  );
}

export function GarlandDivider({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/theme/garland-divider.svg"
      alt=""
      aria-hidden="true"
      className={cn("h-10 w-full object-contain", className)}
    />
  );
}

export function CornerOrnaments({ className }: { className?: string }) {
  const corner = (extra: string) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/theme/corner.svg"
      alt=""
      className={cn(
        "pointer-events-none absolute size-16 opacity-90 sm:size-24",
        extra,
      )}
    />
  );

  return (
    <div
      className={cn(
        "theme-ornament pointer-events-none absolute inset-0 z-20 print:hidden",
        className,
      )}
      aria-hidden="true"
    >
      {corner("top-0 left-0")}
      {corner("top-0 right-0 origin-center scale-x-[-1]")}
      {corner("bottom-0 left-0 origin-center scale-y-[-1]")}
      {corner("bottom-0 right-0 origin-center scale-[-1]")}
    </div>
  );
}

const sectionIcons = {
  expect: "/theme/icon-expect.svg",
  directions: "/theme/icon-directions.svg",
  lookbook: "/theme/icon-lookbook.svg",
  gallery: "/theme/icon-gallery.svg",
  questions: "/theme/icon-questions.svg",
  games: "/theme/icon-games.svg",
} as const;

export type SectionIconName = keyof typeof sectionIcons;

export function SectionHeading({
  id,
  icon,
  children,
  as: Tag = "h2",
}: {
  id: string;
  icon: SectionIconName;
  children: React.ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={sectionIcons[icon]}
        alt=""
        aria-hidden="true"
        className="section-heading-icon mx-auto mb-3 size-9 sm:size-10"
      />
      <Tag
        id={id}
        className="invite-heading font-display text-4xl text-ivory italic sm:text-[2.75rem]"
      >
        {children}
      </Tag>
    </div>
  );
}

export function ThemeStar({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/theme/icon-star.svg"
      alt=""
      aria-hidden="true"
      className={cn("size-4", className)}
    />
  );
}

export function ThemeSnowflake({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/theme/icon-snowflake.svg"
      alt=""
      aria-hidden="true"
      className={cn("size-4", className)}
    />
  );
}
