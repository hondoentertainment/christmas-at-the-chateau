"use client";

import type { GalleryPhoto } from "@/config/event";
import { PhotoLightbox, usePhotoLightbox } from "@/components/photo-lightbox";
import Image from "next/image";

type GalleryProps = {
  photos: GalleryPhoto[];
  emptyTitle: string;
  emptyNote: string;
};

export function Gallery({ photos, emptyTitle, emptyNote }: GalleryProps) {
  const lightbox = usePhotoLightbox(photos);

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
                lightbox.triggers.current[index] = node;
              }}
              className="mb-3 block w-full break-inside-avoid border border-gold/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              onClick={() => lightbox.openFrom(index)}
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

      <PhotoLightbox {...lightbox} photos={photos} />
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
