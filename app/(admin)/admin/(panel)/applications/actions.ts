"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/activity";
import type { FormState } from "@/lib/admin/form";
import { APPLICATION_STATUSES, statusMeta } from "./status";

export async function setApplicationStatus(id: string, status: string) {
  const user = await requireUser();
  const s = z.enum(APPLICATION_STATUSES).parse(status);
  const a = await db.application.update({ where: { id }, data: { status: s }, select: { studentName: true } });
  await logActivity({
    userId: user.id,
    action: "status",
    entity: "application",
    entityId: id,
    summary: `${a.studentName} → ${statusMeta[s].label}`,
  });
  revalidatePath("/admin", "layout");
}

export async function saveApplicationNote(id: string, _prev: FormState, formData: FormData): Promise<FormState> {
  await requireUser();
  const note = String(formData.get("note") ?? "").trim().slice(0, 10_000);
  await db.application.update({ where: { id }, data: { staffNote: note || null } });
  revalidatePath(`/admin/applications/${id}`);
  return { saved: Date.now() };
}

export async function deleteApplication(id: string) {
  const user = await requireUser();
  const a = await db.application.delete({ where: { id }, select: { studentName: true } }).catch(() => null);
  if (a) await logActivity({ userId: user.id, action: "deleted", entity: "application", entityId: id, summary: `Application for ${a.studentName}` });
  revalidatePath("/admin", "layout");
  redirect("/admin/applications?deleted=1");
}
