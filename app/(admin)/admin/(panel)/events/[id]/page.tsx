import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { toKigaliInput } from "@/lib/admin/form";
import { deleteEvent, updateEvent } from "../actions";
import { eventCategories, eventFields } from "../config";

export const metadata: Metadata = { title: "Edit event" };

export default async function EditEventPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const e = await db.event.findUnique({ where: { id } });
  if (!e) notFound();

  return (
    <>
      <PageHeader
        title={e.title}
        back={{ href: "/admin/events", label: "Events" }}
        actions={<DeleteButton action={deleteEvent.bind(null, e.id)} what={e.title} />}
      />
      <ResourceForm
        action={updateEvent.bind(null, e.id)}
        fields={eventFields(await eventCategories())}
        justCreated={saved === "1"}
        cancelHref="/admin/events"
        viewHref={e.status === "PUBLISHED" ? "/news/events" : undefined}
        initial={{
          title: e.title,
          status: e.status,
          category: e.category,
          location: e.location,
          startsAt: toKigaliInput(e.startsAt),
          endsAt: toKigaliInput(e.endsAt),
          linkUrl: e.linkUrl ?? "",
        }}
      />
    </>
  );
}
