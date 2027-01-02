/** Where everything goes on a framed photo. Drawing is in frame-canvas.ts. */
export type FrameStyle = "strip" | "postcard";
export type Box = { x: number; y: number; width: number; height: number };
export type Size = { width: number; height: number };
export type FrameLayout = Size & {
  crest: Box;
  photos: Box[];
  /** Top of the words under the photos. */
  textY: number;
};

export const shotsFor: Record<FrameStyle, number> = { strip: 3, postcard: 1 };

const TEXT_HEIGHT = 300;

export function frameLayout(style: FrameStyle, photos: Size[]): FrameLayout {
  if (style === "strip") {
    const margin = 90;
    const photo = { width: 900, height: 675 };
    const top = 250;
    const gap = 45;
    const boxes = photos.map((_, index) => ({
      x: margin,
      y: top + index * (photo.height + gap),
      ...photo,
    }));
    const textY = top + photos.length * (photo.height + gap);
    return {
      width: 1080,
      height: textY + TEXT_HEIGHT,
      crest: { x: 450, y: 45, width: 180, height: 180 },
      photos: boxes,
      textY,
    };
  }

  // A postcard turns to suit the photo, so nobody loses the top of their head.
  const [photo] = photos;
  const tall = photo !== undefined && photo.height > photo.width;
  const width = tall ? 1200 : 1800;
  const height = tall ? 1800 : 1400;
  const margin = 70;
  const textY = height - TEXT_HEIGHT;
  return {
    width,
    height,
    crest: { x: margin + 20, y: textY + 60, width: 170, height: 170 },
    photos: [{ x: margin, y: margin, width: width - margin * 2, height: textY - margin }],
    textY,
  };
}

/** The part of a photo that fills a box without stretching, kept centred. */
export function coverCrop(source: Size, box: Size): Box {
  const scale = Math.max(box.width / source.width, box.height / source.height);
  const width = box.width / scale;
  const height = box.height / scale;
  return { x: (source.width - width) / 2, y: (source.height - height) / 2, width, height };
}

/** The largest size, up to `start`, at which the words fit the width. */
export function fitFontSize(measured: number, start: number, room: number): number {
  return measured <= room ? start : Math.floor((start * room) / measured);
}

/** A name for the saved file, such as "christmas-at-the-chateau-strip.jpg". */
export function frameFileName(title: string, style: FrameStyle): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "party"}-${style}.jpg`;
}
