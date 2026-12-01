import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { createTestimonial } from "../actions";
import { testimonialFields } from "../config";

export const metadata: Metadata = { title: "New testimonial" };

export default function NewTestimonialPage() {
  return (
    <>
      <PageHeader title="New testimonial" back={{ href: "/admin/testimonials", label: "Testimonials" }} />
      <ResourceForm
        action={createTestimonial}
        fields={testimonialFields}
        initial={{ isActive: true, sortOrder: "0" }}
        submitLabel="Add testimonial"
        cancelHref="/admin/testimonials"
      />
    </>
  );
}
