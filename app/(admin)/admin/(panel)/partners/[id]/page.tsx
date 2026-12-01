import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { deletePartner, updatePartner } from "../actions";
import { partnerFields } from "../config";

export const metadata: Metadata = { title: "Edit partner" };

export default async function EditPartnerPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const p = await db.partner.findUnique({ where: { id } });
  if (!p) notFound();

  return (
    <>
      <PageHeader
        title={p.name}
        back={{ href: "/admin/partners", label: "Partners" }}
        actions={<DeleteButton action={deletePartner.bind(null, p.id)} what={p.name} />}
      />
      <ResourceForm
        action={updatePartner.bind(null, p.id)}
        fields={partnerFields}
        justCreated={saved === "1"}
        cancelHref="/admin/partners"
        initial={{ name: p.name, logoUrl: p.logoUrl ?? "", websiteUrl: p.websiteUrl ?? "", isActive: p.isActive, sortOrder: String(p.sortOrder) }}
      />
    </>
  );
}
