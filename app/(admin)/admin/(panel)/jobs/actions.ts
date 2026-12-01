"use server";

import { db } from "@/lib/db";
import { createRecord, deleteRecord, updateRecord } from "@/lib/admin/crud";
import type { FormState } from "@/lib/admin/form";
import { jobCrud } from "./config";

export async function createJob(_prev: FormState, formData: FormData) {
  return createRecord(jobCrud, formData);
}

export async function updateJob(id: string, _prev: FormState, formData: FormData) {
  return updateRecord(jobCrud, id, formData);
}

export async function deleteJob(id: string) {
  const j = await db.job.findUnique({ where: { id }, select: { title: true } });
  await deleteRecord(jobCrud, id, j?.title ?? "job");
}
