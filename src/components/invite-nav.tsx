"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { InvitationNavLink } from "@/lib/invitation-nav";
import { cn } from "@/lib/utils";

export function InvitationNav({
  links,
  currentHref,
}: {
  links: InvitationNavLink[];
  currentHref?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState({ start: false, end: false });

  const updateOverflow = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setOverflow({
      start: scrollLeft > 2,
      end: scrollLeft + clientWidth < scrollWidth - 2,
    });
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateOverflow();
    const observer = new ResizeObserver(updateOverflow);
    observer.observe(el);
    el.addEventListener("scroll", updateOverflow, { passive: true });
    window.addEventListener("resize", updateOverflow);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", updateOverflow);
      window.removeEventListener("resize", updateOverflow);
    };
  }, [updateOverflow, links]);

  return (
    <nav
      aria-label="Invitation"
      className="sticky top-0 z-30 -mx-5 -mt-8 mb-8 border-y border-gold/30 bg-evergreen/95 px-2 py-1 backdrop-blur-sm print:hidden sm:-mx-10 sm:-mt-12 sm:mb-10 sm:px-4"
    >
      <div
        className={cn(
          "invite-nav-wrap relative",
          overflow.start && "invite-nav-overflow-start",
          overflow.end && "invite-nav-overflow-end",
        )}
      >
        <div
          ref={scrollerRef}
          className="invite-nav-scroller flex gap-x-1 overflow-x-auto sm:flex-wrap sm:justify-center sm:overflow-visible"
        >
          {links.map((item) => {
            const current =
              currentHref !== undefined && item.href === currentHref;
            const short = item.shortLabel;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  item.shown && `${item.shown}-party`,
                  "inline-flex min-h-10 shrink-0 items-center px-2 text-[0.62rem] tracking-[0.12em] whitespace-nowrap text-gold uppercase underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:min-h-11 sm:px-2.5 sm:text-[0.68rem]",
                )}
              >
                {short && short !== item.label ? (
                  <>
                    <span className="sm:hidden">{short}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </>
                ) : (
                  item.label
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
