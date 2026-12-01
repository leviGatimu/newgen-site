import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteAnnouncement, updateAnnouncement } from "../actions";
import { announcementCategories, announcementFields } from "../config";

export const metadata: Metadata = { title: "Edit announcement" };

export default async function EditAnnouncementPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const a = await db.announcement.findUnique({ where: { id } });
  if (!a) notFound();

  return (
    <>
      <PageHeader
        title={a.title}
        back={{ href: "/admin/announcements", label: "Announcements" }}
        actions={<DeleteButton action={deleteAnnouncement.bind(null, a.id)} what={a.title} />}
      />
      <ResourceForm
        action={updateAnnouncement.bind(null, a.id)}
        fields={announcementFields(await announcementCategories())}
        justCreated={saved === "1"}
        cancelHref="/admin/announcements"
        viewHref={a.status === "PUBLISHED" ? "/news/announcements" : undefined}
        initial={{ title: a.title, body: a.body, category: a.category, linkUrl: a.linkUrl ?? "", pinned: a.pinned, status: a.status }}
      />
    </>
  );
}
