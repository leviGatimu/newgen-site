import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/session";
import { APPLICATION_STATUSES, statusMeta, type ApplicationStatus } from "../status";

/**
 * CSV download of applications. Route handlers don't pass through the panel
 * layout, so this checks the session itself.
 */
export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) return new Response("Unauthorized", { status: 401 });

  const s = new URL(req.url).searchParams.get("status");
  const status = APPLICATION_STATUSES.includes(s as ApplicationStatus) ? (s as ApplicationStatus) : undefined;
  const rows = await db.application.findMany({ where: status ? { status } : undefined, orderBy: { createdAt: "desc" } });

  // Quote every cell; neutralise leading =+-@ so spreadsheets don't run formulas.
  const cell = (v: unknown) => {
    let t = v == null ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
    return `"${t.replace(/"/g, '""')}"`;
  };
  const header = ["Received", "Status", "Student", "Date of birth", "Applying for", "Current school", "Parent", "Email", "Phone", "Family notes", "Staff notes"];
  const lines = rows.map((a) =>
    [
      a.createdAt.toISOString(),
      statusMeta[a.status].label,
      a.studentName,
      a.dateOfBirth?.toISOString().slice(0, 10),
      a.yearGroup,
      a.currentSchool,
      a.parentName,
      a.parentEmail,
      a.parentPhone,
      a.notes,
      a.staffNote,
    ]
      .map(cell)
      .join(","),
  );
  const csv = "﻿" + [header.map(cell).join(","), ...lines].join("\r\n");
  const stamp = new Date().toISOString().slice(0, 10);

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="nga-applications-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
