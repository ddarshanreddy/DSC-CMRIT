import type { Metadata } from "next";
import { TEAM_DATA } from "@/data/team";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = {
  title: "Our Team",
  description: TEAM_DATA.subtitle,
};

export default function TeamPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        number={TEAM_DATA.number}
        eyebrow={TEAM_DATA.eyebrow}
        title={TEAM_DATA.title}
        subtitle={TEAM_DATA.subtitle}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM_DATA.members.map((member) => (
          <Card key={member.role} className="flex flex-col p-6" interactive>
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-black bg-orange-500 font-mono text-xl font-black text-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                {member.initial}
              </div>

              <div className="relative h-14 w-14 overflow-hidden rounded-xl border-2 border-black bg-zinc-100">
                <SafeImage
                  src={member.image}
                  alt={`${member.role} profile photo`}
                  fill
                  sizes="56px"
                  className="object-cover"
                  fallbackLabel={member.initial}
                />
              </div>
            </div>

            <h2 className="text-lg font-black uppercase tracking-tight text-[#1A1A1A]">
              {member.role}
            </h2>
            <p className="mt-0.5 text-sm font-bold text-orange-600">
              {member.name}
            </p>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
              {member.bio}
            </p>

            <div className="mt-5 border-t border-zinc-200 pt-4">
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn profile for ${member.role}`}
                className="inline-flex items-center gap-2 rounded-lg border border-black bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#1A1A1A] transition-colors hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-orange-500"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
