import { TerminalHero } from "@/components/home/TerminalHero";
import { StatsRow } from "@/components/home/StatsRow";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <TerminalHero />
      <StatsRow />
    </section>
  );
}
