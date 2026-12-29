import Image from "next/image";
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
import { cn } from "@/lib/utils";

export function InviteShell({
  hero,
  nav,
  children,
  footerExtra,
  compactHero = false,
  compactFooter = false,
  className,
}: {
  hero: React.ReactNode;
  nav: React.ReactNode;
  children: React.ReactNode;
  footerExtra?: React.ReactNode;
  compactHero?: boolean;
  /** Games page: hashtag, copy, optional extra, and share — no repeated lockup. */
  compactFooter?: boolean;
  className?: string;
}) {
  return (
    <main
      id="content"
      className={cn(
        "relative z-10 mx-auto w-full max-w-[920px] px-3 py-6 pb-36 sm:px-6 sm:py-12 sm:pb-12 lg:py-16",
        className,
      )}
    >
      <article className="invite-card relative border border-gold/70 bg-evergreen shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
        <div className="relative m-1.5 border border-gold/35 sm:m-2.5">
          <CornerOrnaments />
          <header className="relative z-10 bg-burgundy px-5 py-4 text-center sm:px-8">
            <Crest className="mx-auto h-12 w-12 sm:h-14 sm:w-14" />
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
              <footer className={cn("text-center", compactFooter ? "mt-8" : "mt-12")}>
                {compactFooter ? null : (
                  <>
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
                    <p className="before-party mt-1 text-sm text-ivory-dim">
                      {event.addressLine}
                    </p>
                  </>
                )}
                {event.photoHashtag.trim() ? (
                  <PhotoHashtag className={compactFooter ? undefined : "mt-6"} compact />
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
        fetchPriority="high"
        sizes="(max-width: 920px) calc(100vw - 1.5rem), 920px"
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
