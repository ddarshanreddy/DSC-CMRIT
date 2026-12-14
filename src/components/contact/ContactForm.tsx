"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CONTACT_PAGE } from "@/data/site";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters long."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    // TODO: connect to server action / backend submission handler
    setSubmittedName(data.fullName);
    reset();
  };

  return (
    <Card className="p-6 sm:p-8">
      <h2 className="text-xl font-black uppercase tracking-tight text-[#1A1A1A]">
        {CONTACT_PAGE.formTitle}
      </h2>

      {submittedName && (
        <div
          role="status"
          className="mt-4 flex items-start gap-3 rounded-xl border-2 border-black bg-orange-50 p-4 text-sm text-[#1A1A1A]"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-orange-500"
            aria-hidden="true"
          />
          <div>
            <p className="font-bold">Message received locally!</p>
            <p className="text-zinc-600">
              Thanks, {submittedName}. Backend submission is not connected yet,
              so this form currently validates and confirms locally.
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-5"
      >
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#1A1A1A]"
          >
            FULL NAME
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            {...register("fullName")}
            className="w-full rounded-xl border-2 border-black bg-white px-4 py-2.5 text-sm text-[#1A1A1A] placeholder:text-zinc-400 focus:border-orange-500 focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-semibold text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#1A1A1A]"
          >
            EMAIL ADDRESS
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
            className="w-full rounded-xl border-2 border-black bg-white px-4 py-2.5 text-sm text-[#1A1A1A] placeholder:text-zinc-400 focus:border-orange-500 focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-semibold text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#1A1A1A]"
          >
            MESSAGE
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Write your message here..."
            aria-invalid={Boolean(errors.message)}
            {...register("message")}
            className="w-full rounded-xl border-2 border-black bg-white px-4 py-2.5 text-sm text-[#1A1A1A] placeholder:text-zinc-400 focus:border-orange-500 focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs font-semibold text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>

        <Button type="submit" disabled={isSubmitting} size="md">
          Send message
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>
    </Card>
  );
}
