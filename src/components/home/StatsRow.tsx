import { Calendar, Code2, Users } from "lucide-react";
import { HOME_STATS, type StatItem } from "@/data/site";
import { Card } from "@/components/ui/Card";

function StatIcon({ icon }: { icon: StatItem["icon"] }) {
  const cls = "h-5 w-5 text-orange-500";
  switch (icon) {
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "calendar":
      return <Calendar className={cls} aria-hidden="true" />;
    case "code":
      return <Code2 className={cls} aria-hidden="true" />;
  }
}

export function StatsRow() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:max-w-xl">
      {HOME_STATS.map((stat) => (
        <Card key={stat.label} className="p-5" interactive>
          <StatIcon icon={stat.icon} />
          <p className="mt-3 text-3xl font-black tracking-tight text-[#1A1A1A]">
            {stat.value}
          </p>
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-widest text-zinc-500">
            {stat.label}
          </p>
        </Card>
      ))}
    </div>
  );
}
