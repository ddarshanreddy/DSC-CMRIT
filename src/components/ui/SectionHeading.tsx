import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  subtitle,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("mb-10", className)}>
      <div className="mb-3 flex items-center gap-2.5">
        <span className="inline-flex items-center rounded-full border border-black bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-[#1A1A1A]">
          {number}
        </span>
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-orange-500">
          {eyebrow}
        </span>
      </div>

      <h1 className="text-4xl font-black uppercase tracking-tight text-[#1A1A1A] sm:text-5xl">
        {title}
      </h1>

      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
          {subtitle}
        </p>
      )}

      <div className="mt-6 h-[2px] w-full bg-[#1A1A1A] relative">
        <div className="absolute left-0 top-0 h-[4px] -translate-y-[1px] w-24 bg-orange-500" />
      </div>
    </header>
  );
}
