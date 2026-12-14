import Link from "next/link";
import { NAV_LINKS, SITE_META } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t-4 border-orange-500 bg-[#1A1A1A] text-zinc-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-baseline text-2xl font-black tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              {SITE_META.brandShort}
              <span className="text-orange-500">.</span>
            </Link>
            <p className="text-sm font-medium text-zinc-300">
              {SITE_META.brandFull}
            </p>
            <p className="text-xs text-zinc-400">{SITE_META.tagline}</p>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
              QUICK LINKS
            </h2>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-4 gap-x-6 gap-y-2 font-mono text-xs">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-zinc-400 transition-colors hover:text-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                    >
                      {link.footerLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-800 pt-6 font-mono text-xs text-zinc-500">
          {SITE_META.copyright}
        </div>
      </div>
    </footer>
  );
}
