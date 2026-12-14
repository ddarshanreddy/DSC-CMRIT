import type { Metadata } from "next";
import { Compass, Sparkles, Users } from "lucide-react";
import { ABOUT_DATA, type ValueItem } from "@/data/about";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = {
  title: "About Us",
  description: ABOUT_DATA.subtitle,
};

function ValueIcon({ icon }: { icon: ValueItem["icon"] }) {
  const cls = "h-5 w-5 text-orange-500";
  switch (icon) {
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "users":
      return <Users className={cls} aria-hidden="true" />;
  }
}

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        number={ABOUT_DATA.number}
        eyebrow={ABOUT_DATA.eyebrow}
        title={ABOUT_DATA.title}
        subtitle={ABOUT_DATA.subtitle}
      />

      {/* Story + Mission & Team Photo */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-6">
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight text-[#1A1A1A]">
              {ABOUT_DATA.storyTitle}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-zinc-600">
              {ABOUT_DATA.storyText}
            </p>
          </div>

          <div>
            <h2 className="text-xl font-black uppercase tracking-tight text-[#1A1A1A]">
              {ABOUT_DATA.missionTitle}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-zinc-600">
              {ABOUT_DATA.missionText}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-2xl border-2 border-black bg-white shadow-[8px_8px_0px_0px_rgba(249,115,22,1)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px]">
              <SafeImage
                src={ABOUT_DATA.teamPhoto.src}
                alt={ABOUT_DATA.teamPhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                fallbackLabel="DSC Community Photo (/images/about/team.jpg)"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="mt-16">
        <div className="mb-6 flex items-center gap-4">
          <h2 className="shrink-0 font-mono text-xs font-bold uppercase tracking-widest text-[#1A1A1A]">
            {ABOUT_DATA.valuesHeading}
          </h2>
          <div className="h-[2px] w-full bg-[#1A1A1A]" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ABOUT_DATA.values.map((val) => (
            <Card key={val.title} className="flex flex-col p-6" interactive>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-orange-50">
                <ValueIcon icon={val.icon} />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight text-[#1A1A1A]">
                {val.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                {val.description}
              </p>
              <div className="mt-5">
                <Badge variant="softOrange">{val.tag}</Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
