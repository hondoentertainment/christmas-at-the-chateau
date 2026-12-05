"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { themeCardClass } from "@/components/theme-ornaments";
import type { PhotoBoothVariant } from "@/config/party-games";
import { cn } from "@/lib/utils";

export function PhotoBoothTabs({
  variants,
  defaultIndex = 0,
}: {
  variants: PhotoBoothVariant[];
  defaultIndex?: number;
}) {
  const [selected, setSelected] = useState(defaultIndex);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();

  function move(next: number) {
    const index = (next + variants.length) % variants.length;
    setSelected(index);
    tabRefs.current[index]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      move(index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      move(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      move(0);
    } else if (event.key === "End") {
      event.preventDefault();
      move(variants.length - 1);
    }
  }

  return (
    <div className={cn("p-5 text-left sm:p-6", themeCardClass)}>
      <div
        role="tablist"
        aria-label="Photo booth camera options"
        className="flex flex-wrap gap-2"
      >
        {variants.map((variant, index) => {
          const selectedTab = index === selected;
          return (
            <button
              key={variant.guideLabel}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-controls={`${baseId}-panel-${index}`}
              aria-selected={selectedTab}
              tabIndex={selectedTab ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "min-h-11 border px-4 text-sm tracking-wide uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                selectedTab
                  ? "border-gold bg-gold/15 text-[#fdf8ef]"
                  : "border-gold/40 bg-transparent text-gold hover:bg-gold/10",
              )}
            >
              {variant.guideLabel}
            </button>
          );
        })}
      </div>
      {variants.map((variant, index) => {
        const selectedPanel = index === selected;
        return (
          <div
            key={variant.guideLabel}
            role="tabpanel"
            id={`${baseId}-panel-${index}`}
            aria-labelledby={`${baseId}-tab-${index}`}
            hidden={!selectedPanel}
          >
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed text-[#fdf8ef]">
              {variant.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            {variant.image ? (
              <div className="mx-auto mt-5 w-[min(100%,20rem)] sm:mx-0 sm:w-full sm:max-w-md">
                <Image
                  src={variant.image.src}
                  alt={variant.image.alt}
                  width={variant.image.width}
                  height={variant.image.height}
                  sizes="(max-width: 640px) 20rem, 28rem"
                  className="h-auto w-full border border-gold/30"
                />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
