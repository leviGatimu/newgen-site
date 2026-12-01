import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Plus } from "lucide-react";
import { db } from "@/lib/db";
import { Badge, Card, DataTable, EmptyState, FilterTabs, Flash, PageHeader, btn, fmtDateTime } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Events" };

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ when?: string; deleted?: string }>;
}) {
  const sp = await searchParams;
  const past = sp.when === "past";
  const now = new Date();
  const events = await db.event.findMany({
    where: past ? { startsAt: { lt: now } } : { startsAt: { gte: now } },
    orderBy: { startsAt: past ? "desc" : "asc" },
  });

  return (
    <>
      <PageHeader
        title="Events"
        description="Open days, showcases and school dates shown on the Events page."
        actions={
          <Link href="/admin/events/new" className={btn.primary}>
            <Plus className="size-4" aria-hidden />
            New event
          </Link>
        }
      />
      <Flash deleted={sp.deleted === "1"} />
      <FilterTabs
        active={past ? "past" : "upcoming"}
        tabs={[
          { label: "Upcoming", href: "/admin/events", value: "upcoming" },
          { label: "Past", href: "/admin/events?when=past", value: "past" },
        ]}
      />
      <Card>
        {events.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title={past ? "No past events" : "No upcoming events"}
            description={past ? undefined : "Add the next open day, showcase or school event."}
            action={!past && <Link href="/admin/events/new" className={btn.primary}>New event</Link>}
          />
        ) : (
          <DataTable
            rows={events}
            rowKey={(e) => e.id}
            href={(e) => `/admin/events/${e.id}`}
            columns={[
              { header: "Event", cell: (e) => e.title },
              { header: "When", cell: (e) => <span className="whitespace-nowrap text-muted-foreground">{fmtDateTime(e.startsAt)}</span> },
              { header: "Location", cell: (e) => <span className="text-muted-foreground">{e.location}</span> },
              { header: "Status", cell: (e) => <Badge tone={e.status === "PUBLISHED" ? "green" : "gray"}>{e.status === "PUBLISHED" ? "Live" : "Draft"}</Badge> },
            ]}
          />
        )}
      </Card>
    </>
  );
}
