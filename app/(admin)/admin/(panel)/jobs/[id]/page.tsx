import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteJob, updateJob } from "../actions";
import { jobFields } from "../config";

export const metadata: Metadata = { title: "Edit opening" };

export default async function EditJobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const j = await db.job.findUnique({ where: { id } });
  if (!j) notFound();

  return (
    <>
      <PageHeader
        title={j.title}
        back={{ href: "/admin/jobs", label: "Careers" }}
        actions={<DeleteButton action={deleteJob.bind(null, j.id)} what={j.title} />}
      />
      <ResourceForm
        action={updateJob.bind(null, j.id)}
        fields={jobFields}
        justCreated={saved === "1"}
        cancelHref="/admin/jobs"
        viewHref={j.status === "OPEN" ? "/about/careers" : undefined}
        initial={{
          title: j.title,
          summary: j.summary,
          details: j.details ?? "",
          type: j.type,
          location: j.location,
          status: j.status,
          sortOrder: String(j.sortOrder),
        }}
      />
    </>
  );
}
