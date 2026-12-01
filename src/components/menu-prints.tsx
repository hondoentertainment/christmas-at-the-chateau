"use client";

import type { MenuPrint } from "@/config/menu";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export function MenuPrints({ prints }: { prints: MenuPrint[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);
  const opener = useRef<number | null>(null);

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
  }, [openIndex]);

  function openFrom(index: number) {
    opener.current = index;
    setOpenIndex(index);
  }

  function handleDialogClose() {
    const index = opener.current;
    setOpenIndex(null);
    requestAnimationFrame(() => {
      if (index !== null) triggers.current[index]?.focus();
    });
  }

  const print = openIndex === null ? null : prints[openIndex];

  return (
    <div className="mt-8">
      <p className="text-center text-[0.68rem] tracking-[0.22em] text-gold uppercase">
        View printable menu
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {prints.map((item, index) => (
          <li key={item.src}>
            <button
              type="button"
              ref={(node) => {
                triggers.current[index] = node;
              }}
              className="theme-card-parchment theme-card block w-full border border-gold/35 p-3 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              onClick={() => openFrom(index)}
            >
              <Image
                src={item.src}
                alt=""
                width={item.width}
                height={item.height}
                sizes="(min-width: 640px) 20rem, calc(100vw - 4rem)"
                className="mx-auto h-auto w-full max-w-xs border border-gold/25"
              />
              <span className="mt-3 block text-sm tracking-wide text-ivory">
                {item.label}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox w-[min(720px,calc(100vw-1.5rem))] border border-gold/70 bg-evergreen p-0 text-ivory print:hidden"
        aria-label={print ? print.alt : "Printable menu"}
        onClose={handleDialogClose}
      >
        {print ? (
          <figure className="m-0">
            <div className="flex items-center justify-end border-b border-gold/30 px-3 py-2">
              <button
                type="button"
                className="min-h-11 px-3 text-[0.72rem] tracking-[0.16em] text-ivory uppercase"
                onClick={closeDialog}
              >
                Close
              </button>
            </div>
            <Image
              src={print.src}
              alt={print.alt}
              width={print.width}
              height={print.height}
              sizes="100vw"
              className="max-h-[80vh] w-full object-contain"
            />
          </figure>
        ) : null}
      </dialog>
    </div>
  );
}
