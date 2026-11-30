import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/countdown";
import { CrestSnow } from "@/components/snow";
import { DiamondRule, Monogram } from "@/components/monogram";
import { RsvpControl } from "@/components/rsvp-control";
import { event } from "@/config/event";
import { displayTime, isUnfilled } from "@/lib/event-display";

function ExpectNote({ label, value }: { label: string; value: string }) {
  const pending = isUnfilled(value);

  return (
    <div className="border border-gold/30 bg-black/15 p-4">
      <h3 className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
        {label}
      </h3>
      <p className="mt-2 font-display text-3xl leading-none text-ivory italic">
        {pending ? "TBD" : value}
      </p>
      {pending ? (
        <p className="mt-3 inline-flex border border-gold/40 bg-burgundy/50 px-2 py-1 text-[0.62rem] tracking-[0.16em] text-ivory uppercase">
          To be filled in
        </p>
      ) : null}
    </div>
  );
}

export function Invitation() {
  const room = event.room.trim();

  return (
    <main className="relative z-10 mx-auto w-full max-w-[920px] px-3 py-6 sm:px-6 sm:py-12 lg:py-16">
      <article className="border border-gold/70 bg-evergreen shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
        <div className="m-1.5 border border-gold/35 sm:m-2.5">
          <header className="bg-burgundy px-5 py-4 text-center sm:px-8">
            <p className="text-[0.68rem] tracking-[0.32em] text-ivory uppercase sm:text-xs">
              {event.hostLine}
            </p>
            <span
              className="mx-auto mt-2 block h-px w-16 bg-gold"
              aria-hidden="true"
            />
          </header>

          <div className="relative bg-pine/40 px-5 py-8 sm:px-10 sm:py-12">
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

              <h1 className="mt-6 max-w-full text-balance font-display text-[2.85rem] leading-[0.92] font-medium text-ivory italic sm:text-7xl lg:text-[5.25rem]">
                {event.title}
              </h1>

              <p className="mt-5 font-display text-xl text-ivory italic sm:text-2xl">
                {event.dateLabel}
              </p>
            </div>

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
                </div>

                <div>
                  <h3 className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
                    Where
                  </h3>
                  <p className="mt-2 font-display text-2xl leading-tight text-ivory italic">
                    {event.locationName}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ivory-dim">
                    {event.locationCity}
                    <br />
                    {event.locationArea}
                    <br />
                    {event.addressLine}
                  </p>
                  {room ? (
                    <p className="mt-2 text-sm text-ivory">{room}</p>
                  ) : null}
                </div>

                <div>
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

            <section aria-labelledby="expect-heading" className="mt-12">
              <h2
                id="expect-heading"
                className="text-center font-display text-4xl text-ivory italic"
              >
                What to expect
              </h2>
              <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-ivory-dim">
                {event.expectIntro}
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <ExpectNote label={event.dressCodeLabel} value={event.dressCode} />
                <ExpectNote
                  label={event.foodLabel}
                  value={event.foodAndDrinks}
                />
              </div>
            </section>

            <section aria-labelledby="travel-heading" className="mt-12">
              <h2
                id="travel-heading"
                className="text-center font-display text-4xl text-ivory italic"
              >
                Getting there
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                <div>
                  <p className="font-display text-2xl text-ivory italic">
                    {event.locationName}, {event.locationCity}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ivory-dim">
                    {event.locationArea}. {event.addressLine}
                  </p>
                  <p className="mt-4 border-l border-gold/70 pl-4 text-sm leading-relaxed text-ivory">
                    {event.parkingNote}
                  </p>
                </div>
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
                </Button>
              </div>
            </section>

            <footer className="mt-12 text-center">
              <DiamondRule />
              <p className="mt-6 font-display text-xl text-ivory italic">
                {event.guestNote}
              </p>
              <p className="mt-2 text-[0.65rem] tracking-[0.22em] text-gold uppercase">
                {event.dateLabel}
              </p>
            </footer>
          </div>
        </div>
      </article>
    </main>
  );
}
