import Image from "next/image";
import { BoothLink } from "@/components/booth-link";
import { PhotoBoothTabs } from "@/components/photo-booth-tabs";
import { TabPage } from "@/components/tab-page";
import {
  SectionHeading,
  themeCardClass,
} from "@/components/theme-ornaments";
import {
  games,
  gamesNote,
  photoBooth,
} from "@/config/party-games";
import {
  icebreakers,
  icebreakersIntro,
  icebreakersTitle,
} from "@/config/icebreakers";
import { cn } from "@/lib/utils";

export function PartyGamesPage() {
  return (
    <TabPage href="/games" className="party-games-page">
      <UnlockedGames />
    </TabPage>
  );
}

function UnlockedGames() {
  return (
    <div className="mt-2 space-y-11">
      <section aria-labelledby="games-heading">
        <SectionHeading id="games-heading" icon="games" as="h1">
          Party Games
        </SectionHeading>
        {gamesNote.trim() ? (
          <p className="mx-auto mt-2 max-w-md text-center text-base leading-relaxed text-[#fdf8ef]">
            {gamesNote}
          </p>
        ) : null}
        <ul className="mt-4 grid gap-4">
          {games.map((game) => (
            <li
              key={game.name}
              className={cn("p-5 text-left sm:p-6", themeCardClass)}
            >
              <h2 className="font-display text-2xl leading-tight text-[#fdf8ef] italic sm:text-3xl">
                {game.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gold">
                {game.summary}
              </p>
              {game.when?.trim() ? (
                <p className="mt-2 text-[0.68rem] tracking-[0.18em] text-gold uppercase">
                  {game.when.trim()}
                </p>
              ) : null}
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                <ol className="min-w-0 flex-1 list-decimal space-y-3 pl-5 text-base leading-relaxed text-[#fdf8ef]">
                  {game.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                  <li className="text-[#f0c4b8]">
                    <span className="tracking-wide uppercase">
                      Elimination:{" "}
                    </span>
                    {game.elimination}
                  </li>
                </ol>
                {game.image ? (
                  <div className="mx-auto w-[min(100%,20rem)] shrink-0 sm:mx-0 sm:w-1/2 sm:max-w-[50%]">
                    <Image
                      src={game.image.src}
                      alt={game.image.alt}
                      width={game.image.width}
                      height={game.image.height}
                      sizes="(max-width: 640px) 20rem, 22rem"
                      className="h-auto w-full border border-gold/30"
                    />
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>


      <section
        id="icebreakers"
        aria-labelledby="icebreakers-heading"
        className="scroll-mt-24"
      >
        <SectionHeading id="icebreakers-heading" icon="questions">
          {icebreakersTitle}
        </SectionHeading>
        <p className="mx-auto mt-2 max-w-xl text-center text-base leading-relaxed text-[#fdf8ef]">
          {icebreakersIntro}
        </p>
        <ol className="mt-4 grid list-none gap-3 p-0">
          {icebreakers.map((question, index) => (
            <li
              key={question}
              className={cn(
                "flex items-start gap-4 p-5 text-left sm:p-6",
                themeCardClass,
              )}
            >
              <span
                className="mt-0.5 w-8 shrink-0 font-display text-2xl leading-none text-gold italic"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <p className="min-w-0 text-base leading-relaxed text-[#fdf8ef]">
                {question}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="photo-booth-heading">
        <SectionHeading id="photo-booth-heading" icon="gallery">
          {photoBooth.title}
        </SectionHeading>
        <p className="mx-auto mt-2 max-w-xl text-center text-base leading-relaxed text-[#fdf8ef]">
          {photoBooth.intro}
        </p>
        <BoothLink />
        <div className="mt-4">
          <PhotoBoothTabs variants={photoBooth.variants} defaultIndex={0} />
        </div>
        <p
          className={cn(
            "mx-auto mt-4 max-w-xl px-5 py-5 text-center",
            themeCardClass,
          )}
        >
          <span className="block font-display text-2xl text-[#fdf8ef] italic">
            {photoBooth.propsTitle}
          </span>
          <span className="mt-2 block text-base leading-relaxed text-[#fdf8ef]">
            {photoBooth.propsNote}
          </span>
        </p>
      </section>
    </div>
  );
}
