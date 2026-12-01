"use server";

import { db } from "@/lib/db";
import { createRecord, deleteRecord, updateRecord } from "@/lib/admin/crud";
import type { FormState } from "@/lib/admin/form";
import { announcementCrud } from "./config";

export async function createAnnouncement(_prev: FormState, formData: FormData) {
  return createRecord(announcementCrud, formData);
}

export async function updateAnnouncement(id: string, _prev: FormState, formData: FormData) {
  return updateRecord(announcementCrud, id, formData);
}

export async function deleteAnnouncement(id: string) {
  const a = await db.announcement.findUnique({ where: { id }, select: { title: true } });
  await deleteRecord(announcementCrud, id, a?.title ?? "announcement");
}
