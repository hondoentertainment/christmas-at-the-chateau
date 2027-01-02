import { event } from "@/config/event";
import { coverCrop, fitFontSize, frameLayout, type FrameStyle } from "@/lib/photo-frame";

export type Paper = "velvet" | "parchment";

const papers: Record<Paper, { image: string; fallback: string; title: string; small: string; line: string }> = {
  velvet: {
    image: "/theme/velvet.webp",
    fallback: "#0f2319",
    title: "#f8f1e3",
    small: "#dcc48a",
    line: "#dcc48a",
  },
  parchment: {
    image: "/theme/parchment.webp",
    fallback: "#f3e6c8",
    title: "#7c2434",
    small: "#4f1722",
    line: "#b08a4a",
  },
};

async function loadImage(src: string): Promise<HTMLImageElement | null> {
  const image = new Image();
  image.src = src;
  try {
    await image.decode();
    return image;
  } catch {
    // The frame is still worth having without its paper or crest.
    return null;
  }
}

/** Draws the photos into a frame with the party's crest, title and date. */
export async function drawFrame(
  shots: ImageBitmap[],
  style: FrameStyle,
  paperName: Paper,
  caption: string,
): Promise<Blob> {
  const paper = papers[paperName];
  const layout = frameLayout(style, shots);
  const canvas = document.createElement("canvas");
  canvas.width = layout.width;
  canvas.height = layout.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot draw pictures.");

  const root = getComputedStyle(document.documentElement);
  const family = root.getPropertyValue("--font-display").trim() || "serif";
  const font = (size: number) => `italic 500 ${size}px ${family}`;
  const [texture, crest] = await Promise.all([
    loadImage(paper.image),
    loadImage("/theme/crest.svg"),
    document.fonts.load(font(40)).catch(() => []),
  ]);

  ctx.fillStyle = (texture && ctx.createPattern(texture, "repeat")) || paper.fallback;
  ctx.fillRect(0, 0, layout.width, layout.height);
  ctx.strokeStyle = paper.line;
  for (const [inset, width] of [
    [24, 5],
    [38, 2],
  ]) {
    ctx.lineWidth = width;
    ctx.strokeRect(inset, inset, layout.width - inset * 2, layout.height - inset * 2);
  }

  layout.photos.forEach((box, index) => {
    const crop = coverCrop(shots[index], box);
    ctx.drawImage(shots[index], crop.x, crop.y, crop.width, crop.height, box.x, box.y, box.width, box.height);
    ctx.lineWidth = 6;
    ctx.strokeRect(box.x, box.y, box.width, box.height);
  });
  if (crest) {
    const { x, y, width, height } = layout.crest;
    if (paperName === "parchment") {
      // The crest is pale gold, so on pale paper it sits on a wax seal.
      ctx.fillStyle = "#7c2434";
      ctx.beginPath();
      ctx.arc(x + width / 2, y + height / 2, width * 0.56, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.drawImage(crest, x, y, width, height);
  }

  // A postcard's crest sits beside the words, so the words take what is left.
  const left = style === "postcard" ? layout.crest.x + layout.crest.width + 30 : 80;
  const room = layout.width - left - 80;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const write = (text: string, size: number, y: number, color: string) => {
    ctx.font = font(size);
    ctx.font = font(fitFontSize(ctx.measureText(text).width, size, room));
    ctx.fillStyle = color;
    ctx.fillText(text, left + room / 2, y);
  };
  const lines: [string, number, string][] = [
    ...(caption.trim() ? [[caption.trim(), 76, paper.title] as [string, number, string]] : []),
    [event.title, caption.trim() ? 46 : 70, caption.trim() ? paper.small : paper.title],
    [[event.dateLabel, event.photoHashtag.trim()].filter(Boolean).join("  ·  "), 38, paper.small],
  ];
  const step = 72;
  const middle = layout.textY + 135;
  lines.forEach(([text, size, color], index) =>
    write(text, size, middle + (index - (lines.length - 1) / 2) * step, color),
  );

  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("The picture could not be made."))),
      "image/jpeg",
      0.92,
    ),
  );
}
