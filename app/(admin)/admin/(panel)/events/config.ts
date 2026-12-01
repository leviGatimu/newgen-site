import { z } from "zod";
import { db } from "@/lib/db";
import type { CrudConfig } from "@/lib/admin/crud";
import type { FieldDef } from "@/components/admin/resource-form";
import { kigaliDateTime, linkField, optionalKigaliDateTime, requiredText, slugify } from "@/lib/admin/form";

export const eventSchema = z
  .object({
    title: requiredText("Title", 200),
    status: z.enum(["DRAFT", "PUBLISHED"]),
    category: requiredText("Category", 60),
    location: requiredText("Location", 160),
    startsAt: kigaliDateTime("Start"),
    endsAt: optionalKigaliDateTime("End"),
    linkUrl: linkField,
  })
  .refine((d) => !d.endsAt || d.endsAt > d.startsAt, { message: "The end must be after the start.", path: ["endsAt"] });

export const eventCrud: CrudConfig<typeof eventSchema> = {
  entity: "event",
  basePath: "/admin/events",
  model: db.event,
  schema: eventSchema,
  publicEntity: "event",
  label: (d) => d.title,
  // Slug is internal (events have no detail page) — derive it, keep it unique.
  toData: (d, { id }) => (id ? d : { ...d, slug: `${slugify(d.title)}-${Date.now().toString(36)}` }),
};

export function eventFields(categories: string[]): FieldDef[] {
  return [
    { name: "title", label: "Event name", kind: "text", required: true, placeholder: "Open Day — meet the school" },
    { name: "startsAt", label: "Starts", kind: "datetime", required: true, hint: "Kigali time." },
    { name: "endsAt", label: "Ends", kind: "datetime", hint: "Optional." },
    { name: "location", label: "Location", kind: "text", required: true, placeholder: "Main Campus, Rugando, Kigali" },
    {
      name: "status",
      label: "Status",
      kind: "select",
      side: true,
      options: [
        { value: "PUBLISHED", label: "Published — on the Events page" },
        { value: "DRAFT", label: "Draft — hidden" },
      ],
    },
    { name: "category", label: "Category", kind: "text", required: true, side: true, suggestions: categories },
    { name: "linkUrl", label: "Link (optional)", kind: "url", side: true, hint: "Where the card goes when clicked, e.g. /admissions/visit." },
  ];
}

export async function eventCategories() {
  const rows = await db.event.findMany({ distinct: ["category"], select: { category: true }, orderBy: { category: "asc" } });
  return rows.map((r) => r.category);
}
