import { event } from "@/config/event";
import { partifulHref, presenterOrganization } from "@/lib/event-display";

export function EventJsonLd() {
  const href = partifulHref(event.partifulUrl);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: "2026-12-05T18:30:00-08:00",
    location: {
      "@type": "Place",
      name: event.locationName,
      address: {
        "@type": "PostalAddress",
        streetAddress: "427 NE 72nd St",
        addressLocality: "Seattle",
        addressRegion: "WA",
        postalCode: "98115",
      },
    },
    organizer: {
      "@type": "Organization",
      name: presenterOrganization(event.presenter),
    },
  };

  if (href) {
    data.offers = {
      "@type": "Offer",
      url: href,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
