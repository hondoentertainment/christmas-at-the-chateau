import type { Metadata } from "next";
import { PhoneBooth } from "@/components/phone-booth";
import { Snow } from "@/components/snow";
import { TabPage } from "@/components/tab-page";
import { SectionHeading } from "@/components/theme-ornaments";
import { event } from "@/config/event";
import { booth } from "@/config/photo-booth";

export const metadata: Metadata = {
  title: `${booth.title} — ${event.title}`,
  description: booth.intro,
};

export default function BoothPage() {
  return (
    <>
      <Snow />
      <TabPage href="/booth">
        <section aria-labelledby="booth-heading">
          <SectionHeading id="booth-heading" icon="gallery" as="h1">
            {booth.title}
          </SectionHeading>
          <p className="mx-auto mt-2 mb-6 max-w-xl text-center text-base leading-relaxed text-ivory">
            {booth.intro}
          </p>
          <PhoneBooth />
        </section>
      </TabPage>
    </>
  );
}
