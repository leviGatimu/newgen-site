"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/activity";
import { checkbox, requiredText, toFieldErrors, type FormState } from "@/lib/admin/form";
import { revalidatePublic } from "@/lib/revalidate";

const url = z
  .preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), z.string().trim().url("Enter a full URL including https://").optional())
  .transform((v) => v ?? null);

const settingsSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
  phone: requiredText("Phone", 40),
  address: requiredText("Address", 200),
  instagramUrl: url,
  facebookUrl: url,
  linkedinUrl: url,
  youtubeUrl: url,
  admissionsBanner: requiredText("Admissions banner", 80),
  admissionsOpen: checkbox,
});

export async function updateSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = settingsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) };

  await db.siteSettings.upsert({ where: { id: 1 }, update: parsed.data, create: { id: 1, ...parsed.data } });
  await logActivity({ userId: user.id, action: "settings", entity: "settings", summary: "Updated site settings" });
  revalidatePublic("settings");
  return { saved: Date.now() };
}
