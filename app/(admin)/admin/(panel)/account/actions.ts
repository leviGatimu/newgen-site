"use server";

import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/admin/guard";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { SESSION_COOKIE } from "@/lib/auth/session";
import { requiredText, toFieldErrors, type FormState } from "@/lib/admin/form";

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = z.object({ name: requiredText("Name", 120) }).safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) };
  await db.adminUser.update({ where: { id: user.id }, data: { name: parsed.data.name } });
  revalidatePath("/admin", "layout");
  return { saved: Date.now() };
}

const passwordSchema = z
  .object({
    current: z.string().min(1, "Enter your current password."),
    next: z.string().min(12, "Use at least 12 characters.").max(200),
    confirm: z.string(),
  })
  .refine((d) => d.next === d.confirm, { message: "The passwords don't match.", path: ["confirm"] });

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = passwordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) };

  const row = await db.adminUser.findUnique({ where: { id: user.id }, select: { passwordHash: true } });
  if (!row || !(await verifyPassword(parsed.data.current, row.passwordHash))) {
    return { fieldErrors: { current: "That isn't your current password." } };
  }

  await db.adminUser.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(parsed.data.next) } });
  await signOutOtherDevices();
  return { saved: Date.now() };
}

function currentTokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

/** Ends every session except this one — e.g. after a lost phone. */
export async function signOutOtherDevices(): Promise<FormState> {
  const user = await requireUser();
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  await db.session.deleteMany({
    where: { userId: user.id, ...(token && { NOT: { tokenHash: currentTokenHash(token) } }) },
  });
  revalidatePath("/admin/account");
  return { saved: Date.now() };
}
