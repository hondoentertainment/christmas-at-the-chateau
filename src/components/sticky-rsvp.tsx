"use client";

import { OpensInNewTab } from "@/components/opens-in-new-tab";
import { event } from "@/config/event";
import { partifulHref } from "@/lib/event-display";
import { useEffect, useState } from "react";

export function StickyRsvp() {
  const href = partifulHref(event.partifulUrl);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!href) return;
    const hero = document.getElementById("hero-rsvp");
    const footer = document.querySelector("footer");
    if (!hero || document.documentElement.dataset.party === "over") return;

    const mobile = window.matchMedia("(max-width: 639px)");
    const scroller = document.getElementById("page-scroll");

    const update = () => {
      const heroRect = hero.getBoundingClientRect();
      const pastHero = heroRect.bottom < 8;
      const footerRect = footer?.getBoundingClientRect();
      const footerNear = footerRect
        ? footerRect.top < window.innerHeight - 8
        : false;
      setVisible(mobile.matches && pastHero && !footerNear);
    };

    scroller?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("scroll", update, { passive: true });
    mobile.addEventListener("change", update);
    update();

    return () => {
      scroller?.removeEventListener("scroll", update);
      window.removeEventListener("scroll", update);
      mobile.removeEventListener("change", update);
      document.body.classList.remove("rsvp-bar-open");
    };
  }, [href]);

  useEffect(() => {
    const scroller = document.getElementById("page-scroll");
    const mobile = window.matchMedia("(max-width: 639px)").matches;
    if (!scroller || !mobile) {
      document.body.classList.remove("rsvp-bar-open");
      scroller?.style.removeProperty("height");
      scroller?.style.removeProperty("overflow-y");
      return;
    }
    if (visible) {
      const top = window.scrollY || scroller.scrollTop;
      document.body.classList.add("rsvp-bar-open");
      scroller.style.height = "calc(100dvh - 7rem)";
      scroller.style.overflowY = "auto";
      scroller.scrollTop = top;
      return;
    }
    const top = scroller.scrollTop;
    document.body.classList.remove("rsvp-bar-open");
    scroller.style.removeProperty("height");
    scroller.style.removeProperty("overflow-y");
    window.scrollTo(0, top);
  }, [visible]);

  if (!href) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-gold/40 bg-evergreen/95 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] print:hidden sm:hidden ${visible ? "" : "pointer-events-none invisible"}`}
      aria-hidden={visible ? undefined : true}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        className="flex min-h-12 items-center justify-center bg-burgundy px-4 text-[0.72rem] tracking-[0.16em] text-ivory uppercase"
      >
        {event.rsvpLabel}
        <OpensInNewTab />
      </a>
    </div>
  );
}
