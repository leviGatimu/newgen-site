"use server";

import { db } from "@/lib/db";
import { createRecord, deleteRecord, updateRecord } from "@/lib/admin/crud";
import type { FormState } from "@/lib/admin/form";
import { partnerCrud } from "./config";

export async function createPartner(_prev: FormState, formData: FormData) {
  return createRecord(partnerCrud, formData);
}

export async function updatePartner(id: string, _prev: FormState, formData: FormData) {
  return updateRecord(partnerCrud, id, formData);
}

export async function deletePartner(id: string) {
  const p = await db.partner.findUnique({ where: { id }, select: { name: true } });
  await deleteRecord(partnerCrud, id, p?.name ?? "partner");
}
