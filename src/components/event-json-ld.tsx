import { event } from "@/config/event";
import { partifulHref, presenterOrganization } from "@/lib/event-display";

export function EventJsonLd() {
  const href = partifulHref(event.partifulUrl);
  const hostName = event.hostLine.replace(/^Hosted by\s+/i, "");
  const organization = presenterOrganization(event.presenter);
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
    organizer: organization
      ? { "@type": "Organization", name: organization }
      : { "@type": "Person", name: hostName },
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
