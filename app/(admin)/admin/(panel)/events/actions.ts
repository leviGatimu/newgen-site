"use server";

import { db } from "@/lib/db";
import { createRecord, deleteRecord, updateRecord } from "@/lib/admin/crud";
import type { FormState } from "@/lib/admin/form";
import { eventCrud } from "./config";

export async function createEvent(_prev: FormState, formData: FormData) {
  return createRecord(eventCrud, formData);
}

export async function updateEvent(id: string, _prev: FormState, formData: FormData) {
  return updateRecord(eventCrud, id, formData);
}

export async function deleteEvent(id: string) {
  const e = await db.event.findUnique({ where: { id }, select: { title: true } });
  await deleteRecord(eventCrud, id, e?.title ?? "event");
}
