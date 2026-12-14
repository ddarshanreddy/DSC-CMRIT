import type { Metadata } from "next";
import { GALLERY_DATA } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: GALLERY_DATA.subtitle,
};

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        number={GALLERY_DATA.number}
        eyebrow={GALLERY_DATA.eyebrow}
        title={GALLERY_DATA.title}
        subtitle={GALLERY_DATA.subtitle}
      />

      <GalleryGrid />
    </section>
  );
}
