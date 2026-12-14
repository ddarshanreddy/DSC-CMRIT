"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_META } from "@/data/site";
import { cn } from "@/lib/utils";
import { DscLogoMark } from "./DscLogoMark";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black bg-white text-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col border-l-2 border-black bg-white p-6 shadow-[-6px_0px_0px_0px_rgba(0,0,0,1)] focus:outline-none">
          <div className="flex items-center justify-between border-b-2 border-black pb-4">
            <div className="flex items-center gap-2.5">
              <DscLogoMark className="h-8 w-8" />
              <div>
                <Dialog.Title className="text-base font-black leading-none text-[#1A1A1A]">
                  {SITE_META.brandShort}
                </Dialog.Title>
                <Dialog.Description className="mt-0.5 text-[11px] font-medium text-zinc-500">
                  {SITE_META.brandFull}
                </Dialog.Description>
              </div>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-black bg-white text-[#1A1A1A] hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <nav aria-label="Mobile navigation" className="mt-6 flex flex-1 flex-col gap-2">
            {NAV_LINKS.map((link, index) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl border-2 px-4 py-3 font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                    isActive
                      ? "border-black bg-orange-500 text-[#1A1A1A] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                      : "border-transparent text-zinc-700 hover:border-black hover:bg-zinc-50"
                  )}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-zinc-500">
                    ({String(index + 1).padStart(2, "0")})
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t-2 border-black pt-4 font-mono text-xs text-zinc-500">
            <p>{SITE_META.terminalHandle}</p>
            <p>{SITE_META.copyright}</p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
