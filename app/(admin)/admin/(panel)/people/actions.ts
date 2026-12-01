"use server";

import { db } from "@/lib/db";
import { createRecord, deleteRecord, updateRecord } from "@/lib/admin/crud";
import type { FormState } from "@/lib/admin/form";
import { personCrud } from "./config";

export async function createPerson(_prev: FormState, formData: FormData) {
  return createRecord(personCrud, formData);
}

export async function updatePerson(id: string, _prev: FormState, formData: FormData) {
  return updateRecord(personCrud, id, formData);
}

export async function deletePerson(id: string) {
  const p = await db.person.findUnique({ where: { id }, select: { name: true } });
  await deleteRecord(personCrud, id, p?.name ?? "person");
}
