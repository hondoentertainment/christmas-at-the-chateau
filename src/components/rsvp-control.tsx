import { OpensInNewTab } from "@/components/opens-in-new-tab";
import { Button } from "@/components/ui/button";
import { event } from "@/config/event";
import { INVITE_LINK_COMING_SOON, partifulHref } from "@/lib/event-display";

const actionClass =
  "h-auto min-h-12 w-full rounded-none px-3 py-3 text-center text-[0.72rem] leading-snug font-medium tracking-[0.14em] whitespace-normal uppercase";

export function RsvpControl() {
  const href = partifulHref(event.partifulUrl);

  if (!href) {
    return (
      <p
        role="status"
        className={`${actionClass} flex items-center justify-center border border-gold/55 text-center text-ivory`}
      >
        {INVITE_LINK_COMING_SOON}
      </p>
    );
  }

  return (
    <Button
      nativeButton={false}
      size="lg"
      className={`${actionClass} border border-gold/80 bg-burgundy text-ivory hover:bg-burgundy-deep`}
      render={
        <a href={href} target="_blank" rel="noopener noreferrer" />
      }
    >
      {event.rsvpLabel}
      <OpensInNewTab />
    </Button>
  );
}
