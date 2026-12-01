import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { createJob } from "../actions";
import { jobFields } from "../config";

export const metadata: Metadata = { title: "New opening" };

export default function NewJobPage() {
  return (
    <>
      <PageHeader title="New opening" back={{ href: "/admin/jobs", label: "Careers" }} />
      <ResourceForm
        action={createJob}
        fields={jobFields}
        initial={{ status: "OPEN", type: "Full-time", location: "Rugando, Kigali", sortOrder: "0" }}
        submitLabel="Create opening"
        cancelHref="/admin/jobs"
      />
    </>
  );
}
