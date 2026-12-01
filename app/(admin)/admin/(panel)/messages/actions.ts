"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/activity";
import type { FormState } from "@/lib/admin/form";

const STATUS = z.enum(["NEW", "READ", "ARCHIVED"]);

export async function setMessageStatus(id: string, status: "NEW" | "READ" | "ARCHIVED") {
  const user = await requireUser();
  const s = STATUS.parse(status);
  const m = await db.contactMessage.update({ where: { id }, data: { status: s }, select: { name: true } });
  if (s === "ARCHIVED") await logActivity({ userId: user.id, action: "status", entity: "message", entityId: id, summary: `Archived message from ${m.name}` });
  revalidatePath("/admin", "layout");
  // Back to the list: re-opening the message would immediately mark it read
  // again, undoing "mark unread".
  if (s !== "READ") redirect("/admin/messages");
}

export async function saveMessageNote(id: string, _prev: FormState, formData: FormData): Promise<FormState> {
  await requireUser();
  const note = String(formData.get("note") ?? "").trim().slice(0, 5000);
  await db.contactMessage.update({ where: { id }, data: { note: note || null } });
  revalidatePath(`/admin/messages/${id}`);
  return { saved: Date.now() };
}

export async function deleteMessage(id: string) {
  const user = await requireUser();
  const m = await db.contactMessage.delete({ where: { id }, select: { name: true } }).catch(() => null);
  if (m) await logActivity({ userId: user.id, action: "deleted", entity: "message", entityId: id, summary: `Message from ${m.name}` });
  revalidatePath("/admin", "layout");
  redirect("/admin/messages?deleted=1");
}
