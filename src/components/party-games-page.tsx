import Image from "next/image";
import Link from "next/link";
import { GamesUnlockRefresh } from "@/components/games-unlock-refresh";
import { InvitationNav } from "@/components/invite-nav";
import { InviteShell } from "@/components/invite-shell";
import {
  Crest,
  GarlandDivider,
  SectionHeading,
  themeCardClass,
} from "@/components/theme-ornaments";
import {
  bestDressed,
  games,
  gamesNote,
  photoBooth,
} from "@/config/party-games";
import { event } from "@/config/event";
import { PresenterLockup } from "@/components/presenter-lockup";
import { GAMES_UNLOCK_LABEL } from "@/lib/games-unlock";
import { invitationNavLinks } from "@/lib/invitation-nav";
import { cn } from "@/lib/utils";

export function PartyGamesPage({ unlocked }: { unlocked: boolean }) {
  const links = invitationNavLinks({
    showLookbook: event.showLookbook,
    showGames: event.showGames,
    showMenu: event.showMenu,
    showGallery: event.gallery.length > 0,
    homePrefix: "/",
  });

  return (
    <InviteShell
      compactHero
      hero={
        <>
          <Link
            href="/"
            className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label="Back to the invitation"
          >
            <Crest className="h-16 w-16 sm:h-20 sm:w-20" />
          </Link>
          <PresenterLockup
            className="mt-4 w-full max-w-sm"
            imageClassName="max-h-12 sm:max-h-14"
          />
          <p className="mt-3 font-display text-xl text-ivory italic sm:text-2xl">
            {event.title}
          </p>
          <GarlandDivider className="mt-4 h-8 w-56 sm:h-10 sm:w-72" />
        </>
      }
      nav={<InvitationNav links={links} currentHref="/games" />}
      footerExtra={
        <p className="mt-6">
          <Link
            href="/"
            className="text-sm tracking-wide text-gold uppercase underline-offset-4 hover:underline"
          >
            Back to the invitation
          </Link>
        </p>
      }
    >
      {unlocked ? <UnlockedGames /> : <LockedGames />}
    </InviteShell>
  );
}

function LockedGames() {
  return (
    <section aria-labelledby="games-heading" className="mt-2">
      <SectionHeading id="games-heading" icon="games" as="h1">
        Party Games
      </SectionHeading>
      <div className="mx-auto mt-8 max-w-md">
        <Image
          src="/theme/games-locked.webp"
          alt="A closed antique wooden chateau door decorated with evergreen garland, a burgundy ribbon, and candlelight in the snow"
          width={800}
          height={1000}
          priority
          sizes="(max-width: 448px) 100vw, 448px"
          className="h-auto w-full border border-gold/40 object-cover"
        />
      </div>
      <p className="mx-auto mt-6 max-w-md border border-gold/70 bg-burgundy/70 px-5 py-6 text-center text-ivory">
        <span className="block font-display text-2xl leading-snug italic sm:text-3xl">
          {GAMES_UNLOCK_LABEL}
        </span>
        <span className="mt-3 block text-sm leading-relaxed text-ivory">
          The party games and best-dressed vote will appear here then.
        </span>
      </p>
      <GamesUnlockRefresh />
    </section>
  );
}

function UnlockedGames() {
  return (
    <div className="mt-2 space-y-16">
      <section aria-labelledby="games-heading">
        <SectionHeading id="games-heading" icon="games" as="h1">
          Party Games
        </SectionHeading>
        {gamesNote.trim() ? (
          <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-ivory-dim">
            {gamesNote}
          </p>
        ) : null}
        <ul className="mt-6 grid gap-4">
          {games.map((game) => (
            <li
              key={game.name}
              className={cn("p-5 text-left sm:p-6", themeCardClass)}
            >
              <h2 className="font-display text-2xl leading-tight text-ivory italic sm:text-3xl">
                {game.name}
              </h2>
              <p className="mt-2 text-[0.68rem] tracking-[0.18em] text-gold uppercase">
                {game.players}
              </p>
              {game.when?.trim() ? (
                <p className="mt-2 text-[0.68rem] tracking-[0.18em] text-gold uppercase">
                  {game.when.trim()}
                </p>
              ) : null}
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-ivory">
                {game.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
                <li>
                  <span className="tracking-wide text-gold uppercase">
                    Elimination:{" "}
                  </span>
                  {game.elimination}
                </li>
              </ol>
              {game.image ? (
                <Image
                  src={game.image.src}
                  alt={game.image.alt}
                  width={game.image.width}
                  height={game.image.height}
                  sizes="(max-width: 640px) calc(100vw - 4rem), 36rem"
                  className="mt-5 h-auto w-full border border-gold/30"
                />
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="photo-booth-heading">
        <SectionHeading id="photo-booth-heading" icon="gallery">
          {photoBooth.title}
        </SectionHeading>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-ivory-dim">
          {photoBooth.intro}
        </p>
        <ul className="mt-6 grid gap-4">
          {photoBooth.variants.map((variant) => (
            <li
              key={variant.guideLabel}
              className={cn("p-5 text-left sm:p-6", themeCardClass)}
            >
              <h3 className="font-display text-2xl leading-tight text-ivory italic">
                {variant.guideLabel}
              </h3>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-ivory">
                {variant.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {variant.image ? (
                <Image
                  src={variant.image.src}
                  alt={variant.image.alt}
                  width={variant.image.width}
                  height={variant.image.height}
                  sizes="(max-width: 640px) calc(100vw - 4rem), 36rem"
                  className="mt-5 h-auto w-full border border-gold/30"
                />
              ) : null}
            </li>
          ))}
        </ul>
        <p
          className={cn(
            "mx-auto mt-4 max-w-xl px-5 py-5 text-center",
            themeCardClass,
          )}
        >
          <span className="block font-display text-2xl text-ivory italic">
            {photoBooth.propsTitle}
          </span>
          <span className="mt-2 block text-sm leading-relaxed text-ivory">
            {photoBooth.propsNote}
          </span>
        </p>
      </section>

      <section aria-labelledby="best-dressed-heading">
        <h2
          id="best-dressed-heading"
          className="invite-heading text-center font-display text-4xl text-ivory italic sm:text-[2.75rem]"
        >
          {bestDressed.title}
        </h2>
        <p
          className={cn(
            "mx-auto mt-6 max-w-xl px-5 py-5 text-center text-sm leading-relaxed text-ivory",
            themeCardClass,
          )}
        >
          {bestDressed.description}
        </p>
      </section>
    </div>
  );
}
