import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteTestimonial, updateTestimonial } from "../actions";
import { testimonialFields } from "../config";

export const metadata: Metadata = { title: "Edit testimonial" };

export default async function EditTestimonialPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const t = await db.testimonial.findUnique({ where: { id } });
  if (!t) notFound();

  return (
    <>
      <PageHeader
        title={`Testimonial by ${t.name}`}
        back={{ href: "/admin/testimonials", label: "Testimonials" }}
        actions={<DeleteButton action={deleteTestimonial.bind(null, t.id)} what={`the testimonial by ${t.name}`} />}
      />
      <ResourceForm
        action={updateTestimonial.bind(null, t.id)}
        fields={testimonialFields}
        justCreated={saved === "1"}
        cancelHref="/admin/testimonials"
        viewHref={t.isActive ? "/" : undefined}
        initial={{ quote: t.quote, name: t.name, role: t.role, imageUrl: t.imageUrl ?? "", isActive: t.isActive, sortOrder: String(t.sortOrder) }}
      />
    </>
  );
}
