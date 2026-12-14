import { Calendar, ExternalLink, MapPin, Mic } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SafeImage } from "@/components/ui/SafeImage";

/**
 * Event record from the Supabase `events` table.
 * Assumed optional columns (id, title, description, date, event_date,
 * location, image_url, registration_url, speaker) are handled safely so
 * missing fields are omitted rather than throwing.
 */
export interface EventRecord {
  id: string | number;
  title: string;
  description?: string | null;
  date?: string | null;
  event_date?: string | null;
  location?: string | null;
  image_url?: string | null;
  registration_url?: string | null;
  speaker?: string | null;
}

interface EventCardProps {
  event: EventRecord;
  isUpcoming: boolean;
}

function formatEventDate(rawDate?: string | null): string | null {
  if (!rawDate) return null;
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return rawDate;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function EventCard({ event, isUpcoming }: EventCardProps) {
  const dateString = formatEventDate(event.date ?? event.event_date);

  return (
    <Card className="flex flex-col overflow-hidden" interactive>
      {event.image_url ? (
        <div className="relative aspect-[4/3] w-full border-b-2 border-black bg-zinc-100">
          <SafeImage
            src={event.image_url}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
            fallbackLabel={event.title}
          />
        </div>
      ) : (
        <div className="flex h-36 items-center justify-center border-b-2 border-black bg-orange-50">
          <Calendar className="h-10 w-10 text-orange-500" aria-hidden="true" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <Badge variant={isUpcoming ? "orange" : "softOrange"}>
            {isUpcoming ? "UPCOMING" : "PAST EVENT"}
          </Badge>
          {dateString && (
            <span className="rounded-md border border-black bg-orange-100 px-2 py-0.5 font-mono text-[11px] font-bold text-[#1A1A1A]">
              {dateString}
            </span>
          )}
        </div>

        <h3 className="text-lg font-black uppercase tracking-tight text-[#1A1A1A]">
          {event.title}
        </h3>

        {event.description && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
            {event.description}
          </p>
        )}

        <div className="mt-4 space-y-1.5 border-t border-zinc-200 pt-3 text-xs text-zinc-600">
          {dateString && (
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-orange-500" aria-hidden="true" />
              <span>{dateString}</span>
            </div>
          )}

          {event.location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-500" aria-hidden="true" />
              <span>{event.location}</span>
            </div>
          )}

          {event.speaker && (
            <div className="flex items-center gap-2">
              <Mic className="h-3.5 w-3.5 shrink-0 text-orange-500" aria-hidden="true" />
              <span>{event.speaker}</span>
            </div>
          )}
        </div>

        {event.registration_url && (
          <a
            href={event.registration_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-black bg-orange-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            Register Now
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </Card>
  );
}
