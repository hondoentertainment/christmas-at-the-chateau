import { event } from "@/config/event";
import { partyOverMs } from "@/lib/time";

/**
 * Marks the page once the party has passed, before anything is drawn. The page
 * is built once and served for weeks, so the visitor's clock has to decide.
 * `before-party` and `after-party` in globals.css follow the mark.
 */
export function PartyState() {
  const script = `if(Date.now()>=${partyOverMs(event.countdown)})document.documentElement.dataset.party="over"`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
