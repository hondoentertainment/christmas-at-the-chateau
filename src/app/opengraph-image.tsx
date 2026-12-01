import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { event } from "@/config/event";
import { displayTime, siteDescription } from "@/lib/event-display";

export const alt = siteDescription(event);
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadOgFonts() {
  "use cache";
  cacheLife("max");
  const [medium, italic] = await Promise.all([
    readFile(join(process.cwd(), "src/fonts/CormorantGaramond-Medium.woff")),
    readFile(
      join(process.cwd(), "src/fonts/CormorantGaramond-MediumItalic.woff"),
    ),
  ]);
  return {
    medium: Buffer.from(medium).toString("base64"),
    italic: Buffer.from(italic).toString("base64"),
  };
}

export default async function OpenGraphImage() {
  const fonts = await loadOgFonts();
  const medium = Buffer.from(fonts.medium, "base64");
  const italic = Buffer.from(fonts.italic, "base64");

  const timeLine = displayTime(event.time);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0c1c16",
          color: "#f6f1e6",
          padding: "40px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            border: "1px solid rgba(212, 188, 125, 0.8)",
            padding: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              background: "#143026",
              borderTop: "10px solid #7a2433",
              padding: "36px 48px",
            }}
          >
            <div
              style={{
                display: "flex",
                letterSpacing: "0.08em",
                fontSize: 22,
                color: "#d4bc7d",
                fontFamily: "Cormorant Garamond",
                fontStyle: "italic",
              }}
            >
              {event.hostLine}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 16,
                fontFamily: "Cormorant Garamond",
                fontStyle: "italic",
                fontWeight: 500,
                fontSize: 48,
                lineHeight: 0.95,
                textAlign: "center",
                maxWidth: 920,
              }}
            >
              {event.title}
            </div>
            <div
              style={{
                display: "flex",
                width: 120,
                height: 1,
                background: "#d4bc7d",
                marginTop: 16,
                marginBottom: 16,
              }}
            />
            <div
              style={{
                display: "flex",
                fontFamily: "Cormorant Garamond",
                fontStyle: "italic",
                fontSize: 36,
              }}
            >
              {event.dateLabel}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 12,
                fontSize: 24,
                color: "#d4bc7d",
              }}
            >
              {timeLine}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 10,
                fontSize: 22,
                color: "#f6f1e6",
              }}
            >
              Festive cocktail attire
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 6,
                fontSize: 22,
                color: "#d4bc7d",
              }}
            >
              {event.adultsOnlyLabel}. {event.adultsOnlyNote}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 14,
                fontSize: 22,
                color: "#e7dfd0",
              }}
            >
              {event.locationName}, {event.addressLine}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Cormorant Garamond",
          data: medium,
          weight: 500,
          style: "normal",
        },
        {
          name: "Cormorant Garamond",
          data: italic,
          weight: 500,
          style: "italic",
        },
      ],
    },
  );
}
