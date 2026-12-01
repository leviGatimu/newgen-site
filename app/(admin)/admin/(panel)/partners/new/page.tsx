import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { createPartner } from "../actions";
import { partnerFields } from "../config";

export const metadata: Metadata = { title: "Add partner" };

export default function NewPartnerPage() {
  return (
    <>
      <PageHeader title="Add partner" back={{ href: "/admin/partners", label: "Partners" }} />
      <ResourceForm
        action={createPartner}
        fields={partnerFields}
        initial={{ isActive: true, sortOrder: "0" }}
        submitLabel="Add partner"
        cancelHref="/admin/partners"
      />
    </>
  );
}
