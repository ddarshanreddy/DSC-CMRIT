import type { Metadata } from "next";
import { Box, Code2, Command, Radio } from "lucide-react";
import { ACTIVITIES_DATA, type ActivityItem } from "@/data/activities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Activities",
  description: ACTIVITIES_DATA.subtitle,
};

function ActivityIcon({ icon }: { icon: ActivityItem["icon"] }) {
  const cls = "h-5 w-5 text-orange-500";
  switch (icon) {
    case "command":
      return <Command className={cls} aria-hidden="true" />;
    case "code":
      return <Code2 className={cls} aria-hidden="true" />;
    case "box":
      return <Box className={cls} aria-hidden="true" />;
    case "radio":
      return <Radio className={cls} aria-hidden="true" />;
  }
}

export default function ActivitiesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        number={ACTIVITIES_DATA.number}
        eyebrow={ACTIVITIES_DATA.eyebrow}
        title={ACTIVITIES_DATA.title}
        subtitle={ACTIVITIES_DATA.subtitle}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ACTIVITIES_DATA.items.map((activity) => (
          <Card key={activity.title} className="flex flex-col p-6" interactive>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-orange-50">
              <ActivityIcon icon={activity.icon} />
            </div>

            <h2 className="text-lg font-black uppercase tracking-tight text-[#1A1A1A]">
              {activity.title}
            </h2>

            <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
              {activity.description}
            </p>

            <div className="mt-5">
              <Badge variant="softOrange">{activity.tag}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
