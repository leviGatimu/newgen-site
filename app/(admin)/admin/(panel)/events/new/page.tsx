import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { createEvent } from "../actions";
import { eventCategories, eventFields } from "../config";

export const metadata: Metadata = { title: "New event" };

export default async function NewEventPage() {
  return (
    <>
      <PageHeader title="New event" back={{ href: "/admin/events", label: "Events" }} />
      <ResourceForm
        action={createEvent}
        fields={eventFields(await eventCategories())}
        initial={{ status: "PUBLISHED" }}
        submitLabel="Create event"
        cancelHref="/admin/events"
      />
    </>
  );
}
