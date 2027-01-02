import Link from "next/link";
import { InvitationNav } from "@/components/invite-nav";
import { InviteShell } from "@/components/invite-shell";
import { PresenterLockup } from "@/components/presenter-lockup";
import { Crest, GarlandDivider } from "@/components/theme-ornaments";
import { event } from "@/config/event";
import { invitationNavLinks } from "@/lib/invitation-nav";

/** A page beside the invitation: small hero, the same tabs, and a way back. */
export function TabPage({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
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
      compactFooter
      className={className}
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
          <GarlandDivider className="mt-3 h-8 w-56 sm:h-10 sm:w-72" />
        </>
      }
      nav={<InvitationNav links={links} currentHref={href} />}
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
      {children}
    </InviteShell>
  );
}
