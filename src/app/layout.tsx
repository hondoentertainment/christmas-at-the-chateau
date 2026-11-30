import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { event } from "@/config/event";
import { siteDescription } from "@/lib/event-display";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const description = siteDescription(event);

function metadataBaseUrl(): URL | undefined {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return new URL(configured);

  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercelHost) {
    return new URL(
      vercelHost.startsWith("http://") || vercelHost.startsWith("https://")
        ? vercelHost
        : `https://${vercelHost}`,
    );
  }

  if (process.env.NODE_ENV === "production") return undefined;
  return new URL("http://127.0.0.1:4721");
}

const metadataBase = metadataBaseUrl();

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: event.title,
  description,
  applicationName: event.title,
  openGraph: {
    title: event.title,
    description,
    type: "website",
    locale: "en_US",
    siteName: event.title,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: event.title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0c1c16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
