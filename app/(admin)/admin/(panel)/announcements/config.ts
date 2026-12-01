import { z } from "zod";
import { db } from "@/lib/db";
import type { CrudConfig } from "@/lib/admin/crud";
import type { FieldDef } from "@/components/admin/resource-form";
import { checkbox, linkField, requiredText } from "@/lib/admin/form";

export const announcementSchema = z.object({
  title: requiredText("Title", 200),
  body: requiredText("Message", 2000),
  category: requiredText("Category", 60),
  linkUrl: linkField,
  pinned: checkbox,
  status: z.enum(["DRAFT", "PUBLISHED"]),
});

export const announcementCrud: CrudConfig<typeof announcementSchema> = {
  entity: "announcement",
  basePath: "/admin/announcements",
  model: db.announcement,
  schema: announcementSchema,
  publicEntity: "announcement",
  label: (d) => d.title,
  async toData(d, { id }) {
    // The page features exactly one pinned notice — pinning this one unpins the rest.
    if (d.pinned) {
      await db.announcement.updateMany({ where: { pinned: true, ...(id && { NOT: { id } }) }, data: { pinned: false } });
    }
    const current = id ? await db.announcement.findUnique({ where: { id }, select: { publishedAt: true } }) : null;
    return { ...d, publishedAt: d.status === "PUBLISHED" ? (current?.publishedAt ?? new Date()) : null };
  },
};

export function announcementFields(categories: string[]): FieldDef[] {
  return [
    { name: "title", label: "Title", kind: "text", required: true },
    { name: "body", label: "Message", kind: "textarea", rows: 5, required: true },
    { name: "linkUrl", label: "Link (optional)", kind: "url", hint: "Adds a button, e.g. /codingacademy or /resources/calendar." },
    {
      name: "status",
      label: "Status",
      kind: "select",
      side: true,
      options: [
        { value: "PUBLISHED", label: "Published" },
        { value: "DRAFT", label: "Draft — hidden" },
      ],
    },
    { name: "category", label: "Category", kind: "text", required: true, side: true, suggestions: categories, hint: "Admissions, Calendar, Families and Notice get their own icons." },
    { name: "pinned", label: "Pin to the top", kind: "checkbox", side: true, hint: "Shown as the featured notice. Only one can be pinned." },
  ];
}

export async function announcementCategories() {
  const rows = await db.announcement.findMany({ distinct: ["category"], select: { category: true } });
  return [...new Set(["Admissions", "Calendar", "Families", "Notice", ...rows.map((r) => r.category)])];
}
