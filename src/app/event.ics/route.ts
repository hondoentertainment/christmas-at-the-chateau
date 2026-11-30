import { event } from "@/config/event";
import { buildIcs } from "@/lib/calendar";

export function GET() {
  return new Response(buildIcs(event), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="christmas-at-the-chateau.ics"',
    },
  });
}
