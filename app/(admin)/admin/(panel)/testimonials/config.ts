import { z } from "zod";
import { db } from "@/lib/db";
import type { CrudConfig } from "@/lib/admin/crud";
import type { FieldDef } from "@/components/admin/resource-form";
import { checkbox, imageField, intField, requiredText } from "@/lib/admin/form";

export const testimonialSchema = z.object({
  quote: requiredText("Quote", 800),
  name: requiredText("Name", 120),
  role: requiredText("Who they are", 120),
  imageUrl: imageField,
  isActive: checkbox,
  sortOrder: intField(0),
});

export const testimonialCrud: CrudConfig<typeof testimonialSchema> = {
  entity: "testimonial",
  basePath: "/admin/testimonials",
  model: db.testimonial,
  schema: testimonialSchema,
  publicEntity: "testimonial",
  label: (d) => `Testimonial by ${d.name}`,
};

export const testimonialFields: FieldDef[] = [
  { name: "quote", label: "Quote", kind: "textarea", rows: 5, required: true, hint: "Use their real words, with their permission." },
  { name: "name", label: "Name", kind: "text", required: true },
  { name: "role", label: "Who they are", kind: "text", required: true, placeholder: "Parent, Year 9 · or · Graduate, Class of 2025" },
  { name: "imageUrl", label: "Photo (optional)", kind: "image", side: true },
  { name: "sortOrder", label: "Order", kind: "number", side: true, hint: "Lower numbers appear first." },
  { name: "isActive", label: "Show on the homepage", kind: "checkbox", side: true },
];
