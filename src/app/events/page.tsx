import { Suspense } from "react";
import type { Metadata } from "next";
import { supabase } from "@/lib/supabase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventCard, type EventRecord } from "@/components/events/EventCard";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Join upcoming sessions, explore past activities and stay connected with the DSC community.",
};

function getEventTimestamp(event: EventRecord): number {
  const raw = event.date ?? event.event_date;
  if (!raw) return 0;
  const parsed = new Date(raw).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
}

async function fetchEventsData() {
  // Note: `events` table in Supabase is queried via the existing client in `src/lib/supabase.ts`.
  // Assumed optional columns: id, title, description, date, event_date, location, image_url, registration_url, speaker.
  const { data, error } = await supabase.from("events").select("*");
  if (error) {
    return { error: error.message, upcomingEvents: [], pastEvents: [], isEmpty: false };
  }

  const events = ((data ?? []) as EventRecord[]).slice().sort((a, b) => {
    return getEventTimestamp(b) - getEventTimestamp(a);
  });

  const referenceTime = Date.now();
  const upcomingEvents = events.filter((e) => {
    const ts = getEventTimestamp(e);
    return ts === 0 || ts >= referenceTime;
  });
  const pastEvents = events.filter((e) => {
    const ts = getEventTimestamp(e);
    return ts !== 0 && ts < referenceTime;
  });

  return {
    error: null,
    upcomingEvents,
    pastEvents,
    isEmpty: events.length === 0,
  };
}

async function EventsContent() {
  const { error, upcomingEvents, pastEvents, isEmpty } = await fetchEventsData();

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-2xl border-2 border-black bg-red-50 p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
      >
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-red-700">
          Error loading events
        </p>
        <p className="mt-1 text-sm text-red-600">{error}</p>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-zinc-400 bg-white/80 p-12 text-center">
        <p className="text-lg font-black uppercase tracking-tight text-[#1A1A1A]">
          No events yet
        </p>
        <p className="mt-2 text-sm text-zinc-500">
          Check back for workshop dates, registration details and event updates.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-14">
      {/* Upcoming Events */}
      <div>
        <div className="mb-6 flex items-center gap-4">
          <h2 className="shrink-0 font-mono text-xs font-bold uppercase tracking-widest text-[#1A1A1A]">
            UPCOMING EVENTS
          </h2>
          <div className="h-[2px] w-full bg-[#1A1A1A]" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {upcomingEvents.map((event) => (
            <EventCard key={event.id} event={event} isUpcoming />
          ))}

          <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-400 bg-white/60 p-8 text-center md:col-span-2">
            <p className="text-base font-black uppercase tracking-tight text-[#1A1A1A]">
              NEW EVENTS WILL BE ANNOUNCED HERE.
            </p>
            <p className="mt-2 max-w-md text-sm text-zinc-500">
              Check back for workshop dates, registration details and event
              updates.
            </p>
          </div>
        </div>
      </div>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <div>
          <div className="mb-6 flex items-center gap-4">
            <h2 className="shrink-0 font-mono text-xs font-bold uppercase tracking-widest text-[#1A1A1A]">
              PAST EVENTS
            </h2>
            <div className="h-[2px] w-full bg-[#1A1A1A]" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pastEvents.map((event) => (
              <EventCard key={event.id} event={event} isUpcoming={false} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function EventsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3" aria-busy="true">
      {[1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="h-80 animate-pulse rounded-2xl border-2 border-black bg-zinc-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        />
      ))}
    </div>
  );
}

export default function EventsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        number="03"
        eyebrow="WHAT’S HAPPENING"
        title="EVENTS & WORKSHOPS"
        subtitle="Join upcoming sessions, explore past activities and stay connected with the DSC community."
      />

      <Suspense fallback={<EventsSkeleton />}>
        <EventsContent />
      </Suspense>
    </section>
  );
}
