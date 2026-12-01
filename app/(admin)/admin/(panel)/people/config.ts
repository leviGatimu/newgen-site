import { z } from "zod";
import { db } from "@/lib/db";
import type { CrudConfig } from "@/lib/admin/crud";
import type { FieldDef } from "@/components/admin/resource-form";
import { checkbox, imageField, intField, optionalText, requiredText } from "@/lib/admin/form";

export const personSchema = z.object({
  name: requiredText("Name", 120),
  role: requiredText("Role", 160),
  type: z.enum(["LEADERSHIP", "FACULTY"]),
  group: requiredText("Team / department", 120),
  bio: optionalText(2000),
  imageUrl: imageField,
  featured: checkbox,
  isActive: checkbox,
  sortOrder: intField(0),
});

export const personCrud: CrudConfig<typeof personSchema> = {
  entity: "person",
  basePath: "/admin/people",
  model: db.person,
  schema: personSchema,
  publicEntity: "person",
  label: (d) => `${d.name} (${d.role})`,
  async toData(d, { id }) {
    // One featured leader (the founder spotlight).
    if (d.featured) {
      await db.person.updateMany({ where: { featured: true, ...(id && { NOT: { id } }) }, data: { featured: false } });
    }
    return d;
  },
};

export function personFields(groups: string[]): FieldDef[] {
  return [
    { name: "name", label: "Full name", kind: "text", required: true },
    { name: "role", label: "Role / title", kind: "text", required: true, placeholder: "Head of Mathematics" },
    { name: "bio", label: "Short bio (optional)", kind: "textarea", rows: 4, hint: "Shown for the featured leader." },
    {
      name: "type",
      label: "Appears on",
      kind: "select",
      side: true,
      options: [
        { value: "LEADERSHIP", label: "Leadership page" },
        { value: "FACULTY", label: "Faculty page" },
      ],
    },
    { name: "group", label: "Team / department", kind: "text", required: true, side: true, suggestions: groups, hint: "People are grouped under this heading." },
    { name: "imageUrl", label: "Photo", kind: "image", side: true, hint: "Portrait works best. Without a photo, initials are shown." },
    { name: "sortOrder", label: "Order", kind: "number", side: true, hint: "Lower numbers appear first." },
    { name: "isActive", label: "Show on the website", kind: "checkbox", side: true },
    { name: "featured", label: "Featured leader", kind: "checkbox", side: true, hint: "The large spotlight at the top of Leadership. Only one person." },
  ];
}

export async function personGroups() {
  const rows = await db.person.findMany({ distinct: ["group"], select: { group: true }, orderBy: { group: "asc" } });
  return rows.map((r) => r.group).filter(Boolean);
}
