"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireOwner } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/activity";
import { hashPassword } from "@/lib/auth/password";
import { requiredText, toFieldErrors } from "@/lib/admin/form";

export type UserFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  saved?: number;
  /** Shown once to the owner, then gone — only its hash is stored. */
  tempPassword?: string;
  createdId?: string;
};

/** 18 random bytes → 24 URL-safe characters (~144 bits). */
function generatePassword() {
  return randomBytes(18).toString("base64url");
}

const roleSchema = z.enum(["OWNER", "EDITOR"]);

export async function createAdmin(_prev: UserFormState, formData: FormData): Promise<UserFormState> {
  const owner = await requireOwner();
  const parsed = z
    .object({
      name: requiredText("Name", 120),
      email: z.string().trim().toLowerCase().email("Enter a valid email address."),
      role: roleSchema,
    })
    .safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) };

  const exists = await db.adminUser.findUnique({ where: { email: parsed.data.email }, select: { id: true } });
  if (exists) return { fieldErrors: { email: "There is already an account with this email." } };

  const tempPassword = generatePassword();
  const user = await db.adminUser.create({
    data: { ...parsed.data, passwordHash: await hashPassword(tempPassword) },
  });
  await logActivity({ userId: owner.id, action: "created", entity: "admin", entityId: user.id, summary: `Added ${user.name} as ${user.role.toLowerCase()}` });
  revalidatePath("/admin/users");
  return { tempPassword, createdId: user.id };
}

/** Would this change leave the school without an active owner? */
async function wouldOrphanOwners(id: string, next: { role?: string; isActive?: boolean }) {
  const target = await db.adminUser.findUnique({ where: { id }, select: { role: true, isActive: true } });
  if (!target || target.role !== "OWNER" || !target.isActive) return false;
  const stillOwner = (next.role ?? target.role) === "OWNER" && (next.isActive ?? target.isActive);
  if (stillOwner) return false;
  const others = await db.adminUser.count({ where: { role: "OWNER", isActive: true, NOT: { id } } });
  return others === 0;
}

export async function updateAdmin(id: string, _prev: UserFormState, formData: FormData): Promise<UserFormState> {
  const owner = await requireOwner();
  const parsed = z
    .object({
      name: requiredText("Name", 120),
      role: roleSchema,
      isActive: z.preprocess((v) => v === "on", z.boolean()),
    })
    .safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) };

  if (id === owner.id && (parsed.data.role !== "OWNER" || !parsed.data.isActive)) {
    return { error: "You can't remove your own owner access or deactivate yourself. Ask another owner to do it." };
  }
  if (await wouldOrphanOwners(id, parsed.data)) {
    return { error: "This is the last active owner. Make someone else an owner first." };
  }

  const user = await db.adminUser.update({ where: { id }, data: parsed.data });
  // Deactivation must take effect now, not when the session expires.
  if (!parsed.data.isActive) await db.session.deleteMany({ where: { userId: id } });
  await logActivity({ userId: owner.id, action: "updated", entity: "admin", entityId: id, summary: `Updated ${user.name} (${user.role.toLowerCase()}${user.isActive ? "" : ", deactivated"})` });
  revalidatePath("/admin/users");
  return { saved: Date.now() };
}

export async function resetAdminPassword(id: string): Promise<UserFormState> {
  const owner = await requireOwner();
  if (id === owner.id) return { error: "Change your own password from My account." };
  const tempPassword = generatePassword();
  const user = await db.adminUser.update({ where: { id }, data: { passwordHash: await hashPassword(tempPassword) }, select: { name: true } });
  await db.session.deleteMany({ where: { userId: id } });
  await logActivity({ userId: owner.id, action: "updated", entity: "admin", entityId: id, summary: `Reset password for ${user.name}` });
  return { tempPassword };
}
