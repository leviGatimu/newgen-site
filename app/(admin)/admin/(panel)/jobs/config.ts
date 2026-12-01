import { z } from "zod";
import { db } from "@/lib/db";
import type { CrudConfig } from "@/lib/admin/crud";
import type { FieldDef } from "@/components/admin/resource-form";
import { intField, optionalText, requiredText } from "@/lib/admin/form";

export const jobSchema = z.object({
  title: requiredText("Job title", 160),
  summary: requiredText("Summary", 400),
  details: optionalText(10_000),
  type: requiredText("Contract type", 60),
  location: requiredText("Location", 120),
  status: z.enum(["OPEN", "CLOSED"]),
  sortOrder: intField(0),
});

export const jobCrud: CrudConfig<typeof jobSchema> = {
  entity: "job",
  basePath: "/admin/jobs",
  model: db.job,
  schema: jobSchema,
  publicEntity: "job",
  label: (d) => d.title,
};

export const jobFields: FieldDef[] = [
  { name: "title", label: "Job title", kind: "text", required: true, placeholder: "Secondary Mathematics Teacher" },
  { name: "summary", label: "Summary", kind: "textarea", rows: 3, required: true, hint: "One line shown in the list of openings." },
  { name: "details", label: "Full description (optional)", kind: "textarea", rows: 10, hint: "Responsibilities and requirements. Shown as an expandable “Full description” under the role." },
  {
    name: "status",
    label: "Status",
    kind: "select",
    side: true,
    options: [
      { value: "OPEN", label: "Open — listed on Careers" },
      { value: "CLOSED", label: "Closed — hidden" },
    ],
  },
  { name: "type", label: "Contract type", kind: "text", required: true, side: true, suggestions: ["Full-time", "Part-time", "Contract", "Internship", "Volunteer"] },
  { name: "location", label: "Location", kind: "text", required: true, side: true },
  { name: "sortOrder", label: "Order", kind: "number", side: true, hint: "Lower numbers appear first." },
];
