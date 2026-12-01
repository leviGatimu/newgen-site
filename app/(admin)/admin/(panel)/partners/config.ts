import { z } from "zod";
import { db } from "@/lib/db";
import type { CrudConfig } from "@/lib/admin/crud";
import type { FieldDef } from "@/components/admin/resource-form";
import { checkbox, imageField, intField, linkField, requiredText } from "@/lib/admin/form";

export const partnerSchema = z.object({
  name: requiredText("Name", 160),
  logoUrl: imageField,
  websiteUrl: linkField,
  isActive: checkbox,
  sortOrder: intField(0),
});

export const partnerCrud: CrudConfig<typeof partnerSchema> = {
  entity: "partner",
  basePath: "/admin/partners",
  model: db.partner,
  schema: partnerSchema,
  publicEntity: "partner",
  label: (d) => d.name,
};

export const partnerFields: FieldDef[] = [
  { name: "name", label: "Organisation name", kind: "text", required: true, placeholder: "Rwanda TVET Board" },
  { name: "websiteUrl", label: "Website (optional)", kind: "url", placeholder: "https://…" },
  { name: "logoUrl", label: "Logo", kind: "image", side: true, hint: "PNG with a transparent or white background works best." },
  { name: "sortOrder", label: "Order", kind: "number", side: true, hint: "Lower numbers appear first." },
  { name: "isActive", label: "Show in the logo strip", kind: "checkbox", side: true },
];
