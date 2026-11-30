"use client";

import type { GalleryPhoto } from "@/config/event";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type GalleryProps = {
  photos: GalleryPhoto[];
  emptyTitle: string;
  emptyNote: string;
};

export function Gallery({ photos, emptyTitle, emptyNote }: GalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerStart = useRef<number | null>(null);
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);
  const opener = useRef<number | null>(null);

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
  }, []);
  const show = useCallback(
    (index: number) => {
      if (photos.length === 0) return;
      const next = (index + photos.length) % photos.length;
      setOpenIndex(next);
    },
    [photos.length],
  );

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
    show(index);
  }

  function handleDialogClose() {
    const index = opener.current;
    setOpenIndex(null);
    requestAnimationFrame(() => {
      if (index !== null) triggers.current[index]?.focus();
    });
  }

  const photo = openIndex === null ? null : photos[openIndex];

  return (
    <div>
      {photos.length === 0 ? (
        <div className="border border-gold/40 bg-black/15 px-6 py-14 text-center">
          <Sprig />
          <p className="mx-auto mt-5 max-w-sm font-display text-2xl leading-snug text-ivory italic sm:text-3xl">
            {emptyTitle}
          </p>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ivory-dim">
            {emptyNote}
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
          {photos.map((item, index) => (
            <button
              key={`${item.src}-${index}`}
              type="button"
              ref={(node) => {
                triggers.current[index] = node;
              }}
              className="mb-3 block w-full break-inside-avoid border border-gold/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              onClick={() => openFrom(index)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
                className="h-auto w-full"
              />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="lightbox w-[min(960px,calc(100vw-1.5rem))] border border-gold/70 bg-evergreen p-0 text-ivory"
        aria-label={photo ? photo.alt : "Photo"}
        onClose={handleDialogClose}
        onKeyDown={(event) => {
          if (photos.length < 2) return;
          if (event.key === "ArrowRight") {
            event.preventDefault();
            show((openIndex ?? 0) + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            show((openIndex ?? 0) - 1);
          }
        }}
      >
        {photo ? (
          <figure
            className="m-0"
            onPointerDown={(event) => {
              pointerStart.current = event.clientX;
            }}
            onPointerUp={(event) => {
              if (pointerStart.current === null || photos.length < 2) return;
              const delta = event.clientX - pointerStart.current;
              pointerStart.current = null;
              if (Math.abs(delta) < 48) return;
              show((openIndex ?? 0) + (delta < 0 ? 1 : -1));
            }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-gold/30 px-3 py-2">
              <p className="text-[0.65rem] tracking-[0.18em] text-gold uppercase">
                {openIndex! + 1} / {photos.length}
              </p>
              <button
                type="button"
                className="min-h-11 px-3 text-[0.72rem] tracking-[0.16em] text-ivory uppercase"
                onClick={closeDialog}
              >
                Close
              </button>
            </div>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="100vw"
              className="max-h-[70vh] w-full object-contain"
            />
            <figcaption className="px-4 py-3 text-center text-sm leading-relaxed text-ivory">
              {photo.alt}
            </figcaption>
            {photos.length > 1 ? (
              <div className="grid grid-cols-2 border-t border-gold/30">
                <button
                  type="button"
                  className="min-h-12 text-[0.72rem] tracking-[0.16em] text-ivory uppercase"
                  onClick={() => show((openIndex ?? 0) - 1)}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="min-h-12 border-l border-gold/30 text-[0.72rem] tracking-[0.16em] text-ivory uppercase"
                  onClick={() => show((openIndex ?? 0) + 1)}
                >
                  Next
                </button>
              </div>
            ) : null}
          </figure>
        ) : null}
      </dialog>
    </div>
  );
}

function Sprig() {
  return (
    <svg
      viewBox="0 0 64 40"
      className="mx-auto h-8 w-12 text-gold"
      aria-hidden="true"
    >
      <path
        d="M4 28c8-2 12-10 14-18 2 8 8 16 16 18-8 2-14 8-16 14C16 36 10 30 4 28Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M32 28c6-1 10-8 12-16 2 8 7 14 14 16-7 2-12 7-14 13-2-6-6-11-12-13Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
