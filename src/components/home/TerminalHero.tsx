import { ArrowRight } from "lucide-react";
import { HOME_HERO, SITE_META } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { DscLogoMark } from "@/components/layout/DscLogoMark";

export function TerminalHero() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left Column */}
      <div className="space-y-6 lg:col-span-7">
        {/* Logo + Terminal Row */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-black bg-white p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <DscLogoMark className="h-11 w-12 border-0 shadow-none" />
            <span className="mt-1 text-center text-[8px] font-bold leading-tight text-zinc-700">
              Developer Student Clubs
            </span>
          </div>

          <div className="w-full max-w-xs overflow-hidden rounded-xl border-2 border-black bg-[#1A1A1A] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-1.5 border-b-2 border-black bg-orange-500 px-3 py-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A1A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A1A]/50" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#1A1A1A]/30" />
              <span className="ml-2 font-mono text-xs font-bold text-[#1A1A1A]">
                {HOME_HERO.terminalHost}
              </span>
            </div>
            <div className="px-4 py-3 font-mono text-sm text-zinc-100">
              <span>{HOME_HERO.terminalCommand}</span>
              <span
                className="ml-1.5 inline-block h-4 w-2 bg-orange-500 align-middle"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Pill Badge */}
        <div>
          <span className="inline-block rounded-full border-2 border-black bg-white px-3.5 py-1 font-mono text-[11px] font-bold tracking-widest text-[#1A1A1A]">
            {HOME_HERO.pillText}
          </span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-4xl font-black uppercase leading-[1.02] tracking-tight text-[#1A1A1A] sm:text-6xl">
          <span className="block">{HOME_HERO.headlineTop}</span>
          <span className="block">{HOME_HERO.headlineMiddle}</span>
          <span className="block text-orange-500">
            {HOME_HERO.headlineAccent}
          </span>
        </h1>

        <p className="max-w-lg text-base leading-relaxed text-zinc-600 sm:text-lg">
          {HOME_HERO.subtext}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <Button href={HOME_HERO.primaryCta.href} variant="primary" size="lg">
            {HOME_HERO.primaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button href={HOME_HERO.secondaryCta.href} variant="secondary" size="lg">
            {HOME_HERO.secondaryCta.label}
          </Button>
        </div>
      </div>

      {/* Right Column: Orange Panel */}
      <div className="relative lg:col-span-5">
        <div className="relative rounded-3xl border-2 border-black bg-orange-500 p-7 text-[#1A1A1A] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:p-8">
          {/* Overlapping Hero Photo */}
          <div className="mb-6 flex items-start justify-between gap-4">
            <span className="font-mono text-xs font-bold tracking-wider">
              {HOME_HERO.panelTag}
            </span>

            <div className="relative -mr-4 -mt-12 h-28 w-44 rotate-2 overflow-hidden rounded-xl border-2 border-black bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:h-32 sm:w-48">
              <SafeImage
                src={HOME_HERO.panelImageSrc}
                alt={HOME_HERO.panelImageAlt}
                fill
                sizes="200px"
                className="object-cover"
                fallbackLabel="DSC Group Photo"
                priority
              />
            </div>
          </div>

          {/* Numbered Pillars */}
          <div className="divide-y-2 divide-black border-b-2 border-black">
            {HOME_HERO.panelItems.map((item) => (
              <div
                key={item.number}
                className="flex items-baseline justify-between py-4"
              >
                <span className="text-2xl font-black tracking-tight sm:text-3xl">
                  {item.title}
                </span>
                <span className="font-mono text-sm font-bold">
                  {item.number}
                </span>
              </div>
            ))}
          </div>

          {/* Panel Footer */}
          <div className="mt-6 flex items-end justify-between">
            <div className="font-mono text-xs font-medium leading-relaxed">
              <p className="font-bold">{SITE_META.terminalHandle}</p>
              <p className="lowercase">{SITE_META.brandFull}</p>
            </div>
            <span
              className="font-mono text-3xl font-black leading-none"
              aria-hidden="true"
            >
              &lt;/&gt;
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
