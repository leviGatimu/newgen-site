"use server";

import { db } from "@/lib/db";
import { createRecord, deleteRecord, updateRecord } from "@/lib/admin/crud";
import type { FormState } from "@/lib/admin/form";
import { testimonialCrud } from "./config";

export async function createTestimonial(_prev: FormState, formData: FormData) {
  return createRecord(testimonialCrud, formData);
}

export async function updateTestimonial(id: string, _prev: FormState, formData: FormData) {
  return updateRecord(testimonialCrud, id, formData);
}

export async function deleteTestimonial(id: string) {
  const t = await db.testimonial.findUnique({ where: { id }, select: { name: true } });
  await deleteRecord(testimonialCrud, id, `Testimonial by ${t?.name ?? "unknown"}`);
}
