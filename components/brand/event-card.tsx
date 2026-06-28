import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import type { EventItem } from "@/content/types";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <Link
      href={event.href}
      className="group flex items-stretch gap-5 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-border-strong hover:shadow-md sm:gap-6 sm:p-6"
    >
      <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-primary py-3 text-primary-foreground sm:w-20">
        <span className="font-display text-2xl leading-none sm:text-3xl">
          {event.date.day}
        </span>
        <span className="mt-1 overline text-gold-400">{event.date.month}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
        <span className="overline text-accent-strong">{event.category}</span>
        <h3 className="text-pretty font-display text-lg font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
          {event.title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden /> {event.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" aria-hidden /> {event.location}
          </span>
        </div>
      </div>
      <ArrowUpRight className="size-5 shrink-0 self-center text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
    </Link>
  );
}
