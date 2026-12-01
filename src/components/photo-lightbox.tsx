"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type LightboxPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function usePhotoLightbox(photos: LightboxPhoto[]) {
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

  return {
    openIndex,
    photo,
    dialogRef,
    pointerStart,
    triggers,
    closeDialog,
    show,
    openFrom,
    handleDialogClose,
  };
}

export function PhotoLightbox({
  photos,
  openIndex,
  photo,
  dialogRef,
  pointerStart,
  closeDialog,
  show,
  handleDialogClose,
}: {
  photos: LightboxPhoto[];
  openIndex: number | null;
  photo: LightboxPhoto | null;
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  pointerStart: React.MutableRefObject<number | null>;
  closeDialog: () => void;
  show: (index: number) => void;
  handleDialogClose: () => void;
}) {
  return (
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
  );
}
