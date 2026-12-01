import Link from "next/link";
import { GamesUnlockRefresh } from "@/components/games-unlock-refresh";
import { CrestSnow } from "@/components/snow";
import { DiamondRule, HeroGarland, Monogram } from "@/components/monogram";
import { ShareButton } from "@/components/share-button";
import { StickyRsvp } from "@/components/sticky-rsvp";
import { bestDressed, games, gamesNote } from "@/config/party-games";
import { event } from "@/config/event";
import { invitationNavLinks } from "@/lib/invitation-nav";

const headingClass =
  "invite-heading text-center font-display text-4xl text-ivory italic sm:text-[2.75rem]";

export function PartyGamesPage({ unlocked }: { unlocked: boolean }) {
  const links = invitationNavLinks({
    showLookbook: event.showLookbook,
    showGames: event.showGames,
    homePrefix: "/",
  });

  return (
    <main
      id="content"
      className="relative z-10 mx-auto w-full max-w-[920px] px-3 py-6 pb-24 sm:px-6 sm:py-12 sm:pb-12 lg:py-16"
    >
      <article className="border border-gold/70 bg-evergreen shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
        <div className="m-1.5 border border-gold/35 sm:m-2.5">
          <header className="bg-burgundy px-5 py-4 text-center sm:px-8">
            <p className="text-balance font-display text-lg text-ivory italic sm:text-xl">
              {event.hostLine}
            </p>
            <span
              className="mx-auto mt-2 block h-px w-16 bg-gold"
              aria-hidden="true"
            />
          </header>

          <div className="relative bg-pine/40 px-5 py-8 sm:px-10 sm:py-12">
            <div
              className="needle-field pointer-events-none absolute inset-0 z-0 opacity-[0.22]"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <CrestSnow />
              <div className="relative mx-auto flex max-w-xl flex-col items-center text-center">
                <Link
                  href="/"
                  className="relative grid size-16 place-items-center text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  aria-label="Back to the invitation"
                >
                  <span
                    className="absolute inset-0 rounded-full bg-burgundy/50"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute inset-1.5 rounded-full border border-gold/60"
                    aria-hidden="true"
                  />
                  <Monogram className="relative size-9" />
                </Link>

                <p className="mt-6 font-display text-xl text-ivory italic sm:text-2xl">
                  {event.title}
                </p>
                <HeroGarland className="mt-3 h-7 w-40 text-gold sm:w-48" />
              </div>

              <nav
                aria-label="Invitation"
                className="sticky top-0 z-30 -mx-5 mt-6 border-y border-gold/30 bg-[#10241b]/95 px-2 py-1 backdrop-blur-sm print:hidden sm:-mx-10 sm:px-4"
              >
                <div className="flex gap-x-1 overflow-x-auto sm:flex-wrap sm:justify-center [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {links.map((item) => {
                    const current = item.href === "/games";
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

              {unlocked ? <UnlockedGames /> : <LockedGames />}

              <footer className="mt-12 text-center">
                <DiamondRule />
                <p className="mt-6 font-display text-2xl text-ivory italic">
                  {event.title}
                </p>
                <p className="mt-2 text-sm text-ivory-dim">{event.dateLabel}</p>
                <p className="mt-1 text-sm text-ivory-dim">{event.addressLine}</p>
                <p className="mt-6">
                  <Link
                    href="/"
                    className="text-sm tracking-wide text-gold uppercase underline-offset-4 hover:underline"
                  >
                    Back to the invitation
                  </Link>
                </p>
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

function LockedGames() {
  return (
    <section aria-labelledby="games-heading" className="mt-10">
      <h1 id="games-heading" className={headingClass}>
        Party Games
      </h1>
      <p className="mx-auto mt-6 max-w-md border border-gold/70 bg-burgundy/70 px-5 py-6 text-center text-ivory">
        <span className="block font-display text-2xl leading-snug italic sm:text-3xl">
          Games unlock on Saturday, Dec 5
        </span>
        <span className="mt-3 block text-sm leading-relaxed text-ivory">
          The party games and best-dressed vote will appear here on the morning
          of the party.
        </span>
      </p>
      <GamesUnlockRefresh />
    </section>
  );
}

function UnlockedGames() {
  return (
    <div className="mt-10 space-y-16">
      <section aria-labelledby="games-heading">
        <h1 id="games-heading" className={headingClass}>
          Party Games
        </h1>
        <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-ivory-dim">
          {gamesNote}
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {games.map((game) => (
            <li
              key={game.name}
              className="border border-gold/35 bg-black/15 p-5 text-left"
            >
              <h2 className="font-display text-2xl leading-tight text-ivory italic">
                {game.name}
              </h2>
              {game.when?.trim() ? (
                <p className="mt-2 text-[0.68rem] tracking-[0.18em] text-gold uppercase">
                  {game.when.trim()}
                </p>
              ) : null}
              <p className="mt-3 text-sm leading-relaxed text-ivory">
                {game.howToPlay}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="best-dressed-heading">
        <h2 id="best-dressed-heading" className={headingClass}>
          {bestDressed.title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl border border-gold/35 bg-black/15 px-5 py-5 text-center text-sm leading-relaxed text-ivory">
          {bestDressed.description}
        </p>
      </section>
    </div>
  );
}
