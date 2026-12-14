import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_PAGE } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: CONTACT_PAGE.subtitle,
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        number={CONTACT_PAGE.number}
        eyebrow={CONTACT_PAGE.eyebrow}
        title={CONTACT_PAGE.title}
        subtitle={CONTACT_PAGE.subtitle}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Card className="divide-y-2 divide-zinc-200 p-6">
            {CONTACT_PAGE.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  social.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group flex items-center justify-between py-4 first:pt-1 last:pb-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 font-mono text-sm font-bold text-orange-600">
                    {social.badge}
                  </span>
                  <div>
                    <p className="font-bold text-[#1A1A1A] group-hover:text-orange-600">
                      {social.name}
                    </p>
                    <p className="text-xs text-zinc-500">{social.handle}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500"
                  aria-hidden="true"
                />
              </a>
            ))}
          </Card>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
