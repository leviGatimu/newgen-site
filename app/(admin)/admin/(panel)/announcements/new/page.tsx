import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { createAnnouncement } from "../actions";
import { announcementCategories, announcementFields } from "../config";

export const metadata: Metadata = { title: "New announcement" };

export default async function NewAnnouncementPage() {
  return (
    <>
      <PageHeader title="New announcement" back={{ href: "/admin/announcements", label: "Announcements" }} />
      <ResourceForm
        action={createAnnouncement}
        fields={announcementFields(await announcementCategories())}
        initial={{ status: "PUBLISHED", category: "Notice" }}
        submitLabel="Publish announcement"
        cancelHref="/admin/announcements"
      />
    </>
  );
}
