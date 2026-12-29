import { event } from "@/config/event";
import { partifulHref, presenterOrganization } from "@/lib/event-display";
import { isoStart } from "@/lib/time";

export function EventJsonLd() {
  const href = partifulHref(event.partifulUrl);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: isoStart(event.countdown),
    location: {
      "@type": "Place",
      name: event.locationName,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.addressLine.split(",")[0],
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
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
