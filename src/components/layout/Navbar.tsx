"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE_META } from "@/data/site";
import { cn } from "@/lib/utils";
import { DscLogoMark } from "./DscLogoMark";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-black bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
        >
          <DscLogoMark />
          <div className="leading-tight">
            <span className="block text-lg font-black tracking-tight text-[#1A1A1A]">
              {SITE_META.brandShort}
            </span>
            <span className="block text-[11px] font-medium text-zinc-500">
              {SITE_META.brandFull}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                  isActive
                    ? "border-2 border-black bg-orange-500 font-bold text-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    : "border-2 border-transparent text-zinc-700 hover:text-[#1A1A1A] hover:underline hover:decoration-orange-500 hover:decoration-2 hover:underline-offset-4"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
