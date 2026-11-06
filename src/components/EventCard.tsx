import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { events, type EventItem } from "@/lib/content";

export function formatEventDate(e: Pick<EventItem, "date" | "endDate">) {
  const d = new Date(e.date);
  if (!e.endDate) return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const end = new Date(e.endDate);
  return `${d.getDate()}–${end.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`;
}

export function eventLink(e: EventItem) {
  return e.href ?? `/events/${events.indexOf(e)}`;
}

export function EventCard({ e }: { e: EventItem }) {
  const upcoming = new Date(e.endDate ?? e.date) >= new Date();
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:shadow-[var(--shadow-soft)]">
      {e.image ? (
        <div className="relative aspect-[16/9] overflow-hidden">
          <img src={e.image} alt={e.title} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className="absolute right-3 top-3 rounded-full bg-green px-3 py-1 text-xs font-semibold text-white">
            {upcoming ? "Upcoming" : "Completed"}
          </span>
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-green">{e.tag}</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug">{e.title}</h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{e.excerpt}</p>
        <div className="mt-5 flex flex-col gap-1.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" /> {formatEventDate(e)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> {e.location}
          </span>
        </div>
        <Link to={eventLink(e)} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-green hover:underline">
          View details <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
