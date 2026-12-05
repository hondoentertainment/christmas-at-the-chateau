import type { Metadata } from "next";
import { Snow } from "@/components/snow";
import { PartyGamesPage } from "@/components/party-games-page";
import { event } from "@/config/event";

export const metadata: Metadata = {
  title: `Party Games — ${event.title}`,
  description:
    "Party games, holiday icebreakers, and photo booth directions.",
};

export default function GamesPage() {
  return (
    <>
      <Snow />
      <PartyGamesPage />
    </>
  );
}
