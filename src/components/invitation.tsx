import { Countdown } from "@/components/countdown";
import { ExpectCards } from "@/components/expect-cards";
import { Gallery } from "@/components/gallery";
import { Lookbook } from "@/components/lookbook";
import { CrestSnow } from "@/components/snow";
import { DiamondRule, Monogram } from "@/components/monogram";
import { OpensInNewTab } from "@/components/opens-in-new-tab";
import { RsvpControl } from "@/components/rsvp-control";
import { StickyRsvp } from "@/components/sticky-rsvp";
import { ShareButton } from "@/components/share-button";
import { Button } from "@/components/ui/button";
import { event } from "@/config/event";
import { displayTime, faqItems } from "@/lib/event-display";

const pageLinks = [
  { href: "#expect-heading", label: "What to expect" },
  { href: "#travel-heading", label: "Directions" },
  ...(event.showLookbook ? [{ href: "#lookbook", label: "Lookbook" }] : []),
  ...(event.showGames ? [{ href: "#games", label: "Games" }] : []),
  { href: "#gallery-heading", label: "Gallery" },
  { href: "#faq-heading", label: "Questions" },
];

export function Invitation() {
  const room = event.room.trim();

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
              <div className="relative grid size-16 place-items-center text-gold">
                <span
                  className="absolute inset-0 rounded-full bg-burgundy/50"
                  aria-hidden="true"
                />
                <span
                  className="absolute inset-1.5 rounded-full border border-gold/60"
                  aria-hidden="true"
                />
                <Monogram className="relative size-9" />
              </div>

              <h1 className="mt-6 max-w-full text-balance font-display text-[2.15rem] leading-[0.95] font-medium text-ivory italic sm:text-6xl lg:text-7xl">
                {event.title}
              </h1>

              <p className="mt-5 font-display text-xl text-ivory italic sm:text-2xl">
                {event.dateLabel}
              </p>
            </div>
            <nav
              aria-label="On this page"
              className="sticky top-0 z-30 -mx-5 mt-6 border-y border-gold/30 bg-[#10241b]/95 px-2 py-1 backdrop-blur-sm sm:-mx-10 sm:px-4"
            >
              <div className="flex gap-x-1 overflow-x-auto sm:flex-wrap sm:justify-center [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {pageLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="inline-flex min-h-10 shrink-0 items-center px-2 text-[0.62rem] tracking-[0.12em] whitespace-nowrap text-gold uppercase underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:min-h-11 sm:text-[0.68rem]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>

            <div className="mt-8">
              <Countdown />
            </div>

            <div className="mt-10">
              <DiamondRule />
            </div>

            <section aria-labelledby="details-heading" className="mt-8">
              <h2 id="details-heading" className="sr-only">
                Details
              </h2>
              <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
                <div>
                  <h3 className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
                    When
                  </h3>
                  <p className="mt-2 font-display text-2xl leading-tight text-ivory italic">
                    {event.dateLabel}
                  </p>
                  <p className="mt-2 text-sm tracking-wide text-gold">
                    {displayTime(event.time)}
                  </p>
                  <div className="mt-4">
                    <Button
                      nativeButton={false}
                      variant="outline"
                      className="h-11 rounded-none border-gold/70 bg-transparent px-3 text-[0.68rem] tracking-[0.14em] whitespace-normal text-ivory uppercase hover:bg-gold/10"
                      render={<a href="/event.ics" download />}
                    >
                      Add to calendar
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
                    Where
                  </h3>
                  <p className="mt-2 font-display text-2xl leading-tight text-ivory italic">
                    {event.locationName}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ivory-dim">
                    {event.locationArea}
                    <br />
                    {event.addressLine}
                  </p>
                  {room ? (
                    <p className="mt-2 text-sm text-ivory">{room}</p>
                  ) : null}
                </div>

                <div id="hero-rsvp">
                  <h3 className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
                    RSVP
                  </h3>
                  <p className="mt-2 font-display text-2xl leading-tight text-ivory italic">
                    {event.rsvpChannel}
                  </p>
                  <div className="mt-4">
                    <RsvpControl />
                  </div>
                </div>
              </div>
            </section>

            <section aria-labelledby="expect-heading" className="mt-12 scroll-mt-16">
              <h2
                id="expect-heading"
                className="text-center font-display text-4xl text-ivory italic"
              >
                What to expect
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-center font-display text-lg leading-relaxed text-ivory italic sm:text-xl">
                {event.activities}
              </p>
              <ExpectCards cards={event.expectCards} credits={event.credits} />
              <div className="mx-auto mt-8 max-w-xl border border-gold/30 bg-black/15 px-5 py-5 text-center">
                <h3 className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
                  {event.dressCodeLabel}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ivory">
                  {event.dressCode}
                </p>
              </div>
            </section>

            <section aria-labelledby="travel-heading" className="mt-12 scroll-mt-16">
              <h2
                id="travel-heading"
                className="text-center font-display text-4xl text-ivory italic"
              >
                Directions
              </h2>
              <div className="mt-6 border border-gold/35 bg-black/15 p-5 sm:p-6">
                <p className="font-display text-2xl text-ivory italic">
                  {event.locationName}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ivory">
                  {event.addressLine}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ivory-dim">
                  {event.locationArea}
                </p>
                <p className="mt-4 border-l border-gold/70 pl-4 text-sm leading-relaxed text-ivory">
                  {event.parkingNote}
                </p>
                <div className="mt-5">
                  <Button
                    nativeButton={false}
                    variant="outline"
                    className="h-auto min-h-12 rounded-none border-gold/70 bg-transparent px-4 py-3 text-center text-[0.72rem] tracking-[0.14em] whitespace-normal text-ivory uppercase hover:bg-gold/10"
                    render={
                      <a
                        href={event.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    {event.mapLabel}
                    <OpensInNewTab />
                  </Button>
                </div>
              </div>
            </section>

            {event.showLookbook ? (
              <section
                id="lookbook"
                aria-labelledby="lookbook-heading"
                className="mt-12 scroll-mt-16"
              >
                <h2
                  id="lookbook-heading"
                  className="text-center font-display text-4xl text-ivory italic"
                >
                  Lookbook
                </h2>
                <Lookbook
                  intro={event.lookbookIntro}
                  groups={event.lookbook}
                  dos={event.lookbookDo}
                  skips={event.lookbookSkip}
                />
              </section>
            ) : null}

            <p className="mx-auto mt-8 max-w-xl border border-gold/70 bg-burgundy/70 px-5 py-4 text-center text-ivory">
              <span className="block text-[0.68rem] tracking-[0.22em] text-gold uppercase">
                {event.adultsOnlyLabel}
              </span>
              <span className="mt-2 block text-sm leading-relaxed">
                {event.adultsOnlyNote}
              </span>
            </p>

            {event.showGames ? (
              <section
                id="games"
                aria-labelledby="games-heading"
                className="mt-12 scroll-mt-16"
              >
                <h2
                  id="games-heading"
                  className="text-center font-display text-4xl text-ivory italic"
                >
                  Games
                </h2>
                <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-ivory-dim">
                  {event.gamesNote}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {event.games.map((game) => (
                    <li
                      key={game.name}
                      className="border border-gold/35 bg-black/15 p-5 text-left"
                    >
                      <h3 className="font-display text-2xl leading-tight text-ivory italic">
                        {game.name}
                      </h3>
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
            ) : null}

            <section aria-labelledby="gallery-heading" className="mt-12 scroll-mt-16">
              <h2
                id="gallery-heading"
                className="text-center font-display text-4xl text-ivory italic"
              >
                Gallery
              </h2>
              <div className="mt-6">
                <Gallery
                  photos={event.gallery}
                  emptyTitle={event.galleryEmpty}
                  emptyNote={event.galleryEmptyNote}
                />
              </div>
            </section>

            <section aria-labelledby="faq-heading" className="mt-12 scroll-mt-16">
              <h2
                id="faq-heading"
                className="text-center font-display text-4xl text-ivory italic"
              >
                Questions
              </h2>
              <dl className="mx-auto mt-6 max-w-xl">
                {faqItems(event).map((item) => (
                  <div key={item.question} className="border-t border-gold/30 py-4">
                    <dt className="text-[0.68rem] tracking-[0.18em] text-gold uppercase">
                      {item.question}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ivory">
                      {item.href ? (
                        <>
                          RSVP through{" "}
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-gold/70 underline-offset-4"
                          >
                            Partiful
                            <OpensInNewTab />
                          </a>
                          .
                        </>
                      ) : (
                        item.answer
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <footer className="mt-12 text-center">
              <DiamondRule />
              <p className="mt-6 font-display text-2xl text-ivory italic">
                {event.title}
              </p>
              <p className="mt-2 text-sm text-ivory-dim">{event.dateLabel}</p>
              <p className="mt-1 text-sm text-ivory-dim">{event.addressLine}</p>
              {event.credits.length > 0 ? (
                <div className="mx-auto mt-8 max-w-md">
                  <h2 className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
                    Thank you
                  </h2>
                  <ul className="mt-3 space-y-1 text-sm text-ivory">
                    {event.credits.map((credit) => (
                      <li key={credit.role}>
                        {credit.role} by {credit.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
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
