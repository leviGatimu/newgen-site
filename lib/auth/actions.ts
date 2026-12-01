"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { z } from "zod";
import { db } from "@/lib/db";
import { verifyPassword } from "./password";
import {
  createSession,
  destroyCurrentSession,
  setSessionCookie,
} from "./session";

export type LoginState = { error?: string };

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
  next: z.string().optional(),
});

/** Only same-origin paths — stops `?next=https://evil.example` open redirects. */
function safeNext(next: string | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return "/admin";
  return next;
}

export async function login(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next") ?? undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Check your details." };
  }

  const { email, password, next } = parsed.data;
  const user = await db.adminUser.findUnique({ where: { email } });

  // Always run a verification, even when the account is missing, so response
  // time doesn't reveal which emails exist. The message stays deliberately
  // vague for the same reason.
  const dummyHash =
    "scrypt$00000000000000000000000000000000$" + "0".repeat(128);
  const ok = await verifyPassword(password, user?.passwordHash ?? dummyHash);

  if (!user || !ok || !user.isActive) {
    return { error: "Incorrect email or password." };
  }

  const headerList = await headers();
  const { token, expiresAt } = await createSession(user.id, {
    userAgent: headerList.get("user-agent"),
    ip:
      headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      headerList.get("x-real-ip"),
  });

  await setSessionCookie(token, expiresAt);
  await db.adminUser.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  redirect(safeNext(next));
}

export async function logout() {
  await destroyCurrentSession();
  redirect("/admin/login");
}
