import { BoothLink } from "@/components/booth-link";
import { Countdown } from "@/components/countdown";
import { ExpectCards } from "@/components/expect-cards";
import { Gallery } from "@/components/gallery";
import { InvitationNav } from "@/components/invite-nav";
import { InviteShell } from "@/components/invite-shell";
import { ParkingNotes } from "@/components/parking-notes";
import { Lookbook } from "@/components/lookbook";
import { PartyMenu } from "@/components/party-menu";
import { PhotoHashtag } from "@/components/photo-hashtag";
import { PresenterLockup } from "@/components/presenter-lockup";
import { OpensInNewTab } from "@/components/opens-in-new-tab";
import { RsvpControl } from "@/components/rsvp-control";
import {
  Crest,
  GarlandDivider,
  SectionHeading,
  themeCardClass,
} from "@/components/theme-ornaments";
import { Button } from "@/components/ui/button";
import { event } from "@/config/event";
import { booth } from "@/config/photo-booth";
import { displayTime, faqItems } from "@/lib/event-display";
import { invitationNavLinks } from "@/lib/invitation-nav";
import { cn } from "@/lib/utils";
import Link from "next/link";

const sectionClass = "section-reveal mt-16 scroll-mt-16 sm:mt-20";

const pageLinks = invitationNavLinks({
  showLookbook: event.showLookbook,
  showGames: event.showGames,
  showMenu: event.showMenu,
  showGallery: event.gallery.length > 0,
});

export function Invitation() {
  const room = event.room.trim();

  return (
    <InviteShell
      hero={
        <>
          <Crest className="h-20 w-20 sm:h-24 sm:w-24" />
          <PresenterLockup
            className="mt-5 w-full max-w-md sm:max-w-lg"
            imageClassName="max-h-16 sm:max-h-20"
          />
          <h1 className="mt-4 max-w-full text-balance font-display text-[2.15rem] leading-[0.95] font-medium text-ivory italic sm:text-6xl lg:text-7xl">
            {event.title}
          </h1>
          <p className="mt-5 font-display text-xl text-ivory italic sm:text-2xl">
            {event.dateLabel}
          </p>
          {event.time.trim() ? (
            <p className="mt-2 text-sm tracking-wide text-gold sm:text-base">
              {displayTime(event.time)}
            </p>
          ) : null}
          <p className="mt-1 font-display text-lg text-ivory-dim italic sm:text-xl">
            {event.locationName}
          </p>
          <GarlandDivider className="mt-4 h-8 w-56 sm:h-10 sm:w-72" />
        </>
      }
      nav={<InvitationNav links={pageLinks} />}
      footerExtra={
        event.credits.length > 0 ? (
          <div className={cn("mx-auto mt-8 max-w-md p-5", themeCardClass)}>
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
        ) : null
      }
    >
      <section
        aria-labelledby="after-heading"
        className="after-party mx-auto max-w-xl text-center"
      >
        <h2
          id="after-heading"
          className="font-display text-3xl text-ivory italic sm:text-4xl"
        >
          {event.afterHeading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-ivory">
          {event.afterNote}
        </p>
      </section>

      <div className="before-party">
        <Countdown />
      </div>

      <section aria-labelledby="details-heading" className="before-party mt-8">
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
            {event.entranceNote.trim() ? (
              <p className="mt-3 text-sm leading-relaxed text-ivory">
                {event.entranceNote}
              </p>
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

      <section
        aria-labelledby="expect-heading"
        className={cn("before-party", sectionClass)}
      >
        <SectionHeading id="expect-heading" icon="expect">
          What to expect
        </SectionHeading>
        <p className="mx-auto mt-4 max-w-2xl text-center font-display text-lg leading-relaxed text-ivory italic sm:text-xl">
          {event.activities}
        </p>
        <ExpectCards cards={event.expectCards} credits={event.credits} />
        <div
          className={cn(
            "theme-card-parchment mx-auto mt-8 max-w-xl px-5 py-5 text-center",
            themeCardClass,
          )}
        >
          <h3 className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
            {event.dressCodeLabel}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-ivory">
            {event.dressCode}
          </p>
        </div>
      </section>

      {event.showMenu ? (
        <section
          id="menu"
          aria-labelledby="menu-heading"
          className={sectionClass}
        >
          <PartyMenu credits={event.credits} />
        </section>
      ) : null}

      <section
        aria-labelledby="travel-heading"
        className={cn("before-party", sectionClass, "pb-28 sm:pb-0")}
      >
        <SectionHeading id="travel-heading" icon="directions">
          Directions
        </SectionHeading>
        <div className={cn("mt-6 p-5 sm:p-6", themeCardClass)}>
          <p className="font-display text-2xl text-ivory italic">
            {event.locationName}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ivory">
            {event.addressLine}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ivory-dim">
            {event.locationArea}
          </p>
          {event.entranceNote.trim() ? (
            <p className="mt-4 border-l border-gold/70 pl-4 text-sm leading-relaxed text-ivory">
              {event.entranceNote}
            </p>
          ) : null}
          {event.parkingSections.length > 0 ? (
            <ParkingNotes sections={event.parkingSections} />
          ) : event.parkingNote.trim() ? (
            <p className="mt-3 text-sm leading-relaxed text-ivory-dim">
              {event.parkingNote}
            </p>
          ) : null}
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
          className={cn("before-party", sectionClass)}
        >
          <SectionHeading id="lookbook-heading" icon="lookbook">
            Lookbook
          </SectionHeading>
          <Lookbook
            intro={event.lookbookIntro}
            groups={event.lookbook}
            dos={event.lookbookDo}
            skips={event.lookbookSkip}
          />
        </section>
      ) : null}

      <p className="before-party mx-auto mt-8 max-w-xl border border-gold/70 bg-burgundy/70 px-5 py-4 text-center text-ivory">
        <span className="block text-[0.68rem] tracking-[0.22em] text-gold uppercase">
          {event.adultsOnlyLabel}
        </span>
        <span className="mt-2 block text-sm leading-relaxed">
          {event.adultsOnlyNote}
        </span>
      </p>

      {event.showGames ? (
        <div className="mx-auto mt-8 grid max-w-xl gap-3">
          <p className={cn("px-5 py-5 text-center", themeCardClass)}>
            <Link
              href="/games"
              className="block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="block text-[0.68rem] tracking-[0.22em] text-gold uppercase">
                Games
              </span>
              <span className="mt-2 block font-display text-xl leading-snug text-ivory italic sm:text-2xl">
                Candy Cane Hang, Candy Cane Twirl, and the photo booth
              </span>
            </Link>
          </p>
          <p className={cn("px-5 py-5 text-center", themeCardClass)}>
            <Link
              href="/games#icebreakers"
              className="block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="block text-[0.68rem] tracking-[0.22em] text-gold uppercase">
                Get to Know You
              </span>
              <span className="mt-2 block font-display text-xl leading-snug text-ivory italic sm:text-2xl">
                15 holiday icebreakers
              </span>
            </Link>
          </p>
        </div>
      ) : null}

      <section aria-labelledby="gallery-heading" className={sectionClass}>
        <SectionHeading id="gallery-heading" icon="gallery">
          Gallery
        </SectionHeading>
        {event.photoShareLine.trim() ? (
          <PhotoHashtag className="mx-auto mt-5 max-w-xl" />
        ) : null}
        <div className="mt-6">
          <Gallery
            photos={event.gallery}
            emptyTitle={event.galleryEmpty}
            emptyNote={event.galleryEmptyNote}
          />
        </div>
        <p className="after-party mt-6 text-center text-base text-ivory">{booth.inviteAfter}</p>
        <BoothLink />
      </section>

      <section
        aria-labelledby="faq-heading"
        className={cn("before-party", sectionClass)}
      >
        <SectionHeading id="faq-heading" icon="questions">
          Questions
        </SectionHeading>
        <dl className={cn("theme-card-parchment mx-auto mt-6 max-w-xl px-5", themeCardClass)}>
          {faqItems(event).map((item) => (
            <div key={item.question} className="border-t border-gold/30 py-4 first:border-t-0">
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
                ) : item.id === "parking" ? (
                  <ParkingNotes sections={event.parkingSections} compact />
                ) : (
                  item.answer
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </InviteShell>
  );
}
