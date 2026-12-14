"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import { FAQ_DATA } from "@/data/faq";

export function FaqAccordion() {
  return (
    <Accordion.Root
      type="single"
      collapsible
      defaultValue={FAQ_DATA.items[0]?.id}
      className="mx-auto max-w-3xl space-y-4"
    >
      {FAQ_DATA.items.map((item) => (
        <Accordion.Item
          key={item.id}
          value={item.id}
          className="group overflow-hidden rounded-2xl border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-colors data-[state=open]:border-orange-500"
        >
          <Accordion.Header>
            <Accordion.Trigger className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-black uppercase tracking-tight text-[#1A1A1A] hover:bg-orange-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-500">
              <span>{item.question}</span>
              <span className="shrink-0 text-orange-500" aria-hidden="true">
                <Plus className="h-5 w-5 group-data-[state=open]:hidden" />
                <Minus className="hidden h-5 w-5 group-data-[state=open]:block" />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>

          <Accordion.Content className="px-6 pb-5 pt-1 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {item.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
