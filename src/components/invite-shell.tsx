import Image from "next/image";
import Link from "next/link";
import { CrestSnow } from "@/components/snow";
import { ShareButton } from "@/components/share-button";
import { StickyRsvp } from "@/components/sticky-rsvp";
import {
  CornerOrnaments,
  Crest,
  GarlandDivider,
} from "@/components/theme-ornaments";
import { PhotoHashtag } from "@/components/photo-hashtag";
import { PresenterLockup } from "@/components/presenter-lockup";
import { event } from "@/config/event";
import type { InvitationNavLink } from "@/lib/invitation-nav";
import { cn } from "@/lib/utils";

export function InviteShell({
  hero,
  nav,
  children,
  footerExtra,
  compactHero = false,
}: {
  hero: React.ReactNode;
  nav: React.ReactNode;
  children: React.ReactNode;
  footerExtra?: React.ReactNode;
  compactHero?: boolean;
}) {
  return (
    <main
      id="content"
      className="relative z-10 mx-auto w-full max-w-[920px] px-3 py-6 pb-24 sm:px-6 sm:py-12 sm:pb-12 lg:py-16"
    >
      <article className="invite-card relative border border-gold/70 bg-evergreen shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
        <div className="relative m-1.5 border border-gold/35 sm:m-2.5">
          <CornerOrnaments />
          <header className="relative z-10 bg-burgundy px-5 py-4 text-center sm:px-8">
            <Crest className="mx-auto h-12 w-12 sm:h-14 sm:w-14" />
            <p className="mt-2 text-balance font-display text-lg text-ivory italic sm:text-xl">
              {event.hostLine}
            </p>
            <span
              className="mx-auto mt-2 block h-px w-16 bg-gold"
              aria-hidden="true"
            />
          </header>
          <InviteHero compact={compactHero}>{hero}</InviteHero>
          <div className="invite-body relative px-5 py-8 sm:px-10 sm:py-12">
            <div className="relative z-10">
              {nav}
              {children}
              <footer className="mt-12 text-center">
                <GarlandDivider className="mx-auto mb-6 h-10 w-full max-w-lg sm:h-12" />
                <Crest className="mx-auto h-16 w-16" />
                <PresenterLockup
                  className="mx-auto mt-4 w-full max-w-xs"
                  imageClassName="max-h-12"
                />
                <p className="mt-4 font-display text-2xl text-ivory italic">
                  {event.title}
                </p>
                <p className="mt-2 text-sm text-ivory-dim">{event.dateLabel}</p>
                <p className="mt-1 text-sm text-ivory-dim">
                  {event.addressLine}
                </p>
                {event.photoHashtag.trim() ? (
                  <PhotoHashtag className="mt-6" compact />
                ) : null}
                {footerExtra}
                <div className="mt-6 flex justify-center">
                  <ShareButton />
                </div>
              </footer>
              <StickyRsvp />
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}

export function InviteHero({
  children,
  compact,
}: {
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "invite-hero relative isolate overflow-hidden",
        compact ? "min-h-[20rem] sm:min-h-[22rem]" : "min-h-[28rem] sm:min-h-[34rem]",
      )}
    >
      <Image
        src="/theme/hero.webp"
        alt="A French alpine chateau at night in falling snow, with warm light glowing in the windows"
        width={1536}
        height={864}
        priority
        sizes="(max-width: 920px) 100vw, 920px"
        className="absolute inset-0 size-full object-cover print:hidden"
      />
      <div className="hero-overlay pointer-events-none absolute inset-0 print:hidden" aria-hidden="true" />
      <CrestSnow />
      <div
        className={cn(
          "relative z-10 mx-auto flex max-w-xl flex-col items-center text-center",
          compact ? "px-5 py-10 sm:py-12" : "px-5 py-12 sm:px-10 sm:py-16",
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function InvitationNav({
  links,
  currentHref,
}: {
  links: InvitationNavLink[];
  currentHref?: string;
}) {
  return (
    <nav
      aria-label="Invitation"
      className="sticky top-0 z-30 -mx-5 -mt-8 mb-8 border-y border-gold/30 bg-evergreen/95 px-2 py-1 backdrop-blur-sm print:hidden sm:-mx-10 sm:-mt-12 sm:mb-10 sm:px-4"
    >
      <div className="flex gap-x-1 overflow-x-auto sm:flex-wrap sm:justify-center [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {links.map((item) => {
          const current = currentHref !== undefined && item.href === currentHref;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current ? "page" : undefined}
              className="inline-flex min-h-10 shrink-0 items-center px-2 text-[0.62rem] tracking-[0.12em] whitespace-nowrap text-gold uppercase underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:min-h-11 sm:text-[0.68rem]"
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
