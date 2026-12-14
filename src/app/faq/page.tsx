import type { Metadata } from "next";
import { FAQ_DATA } from "@/data/faq";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: FAQ_DATA.subtitle,
};

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        number={FAQ_DATA.number}
        eyebrow={FAQ_DATA.eyebrow}
        title={FAQ_DATA.title}
        subtitle={FAQ_DATA.subtitle}
      />

      <FaqAccordion />
    </section>
  );
}
