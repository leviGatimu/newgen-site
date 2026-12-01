import "server-only";

import { redirect } from "next/navigation";
import { getCurrentUser, type SessionUser } from "@/lib/auth/session";

/**
 * Every admin server action starts with one of these. The panel layout guards
 * page renders, but server actions are separate POST endpoints that can be
 * called directly — each must re-check on its own.
 */
export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  return user;
}

/** OWNER-only operations: managing admin accounts. */
export async function requireOwner(): Promise<SessionUser> {
  const user = await requireUser();
  if (user.role !== "OWNER") redirect("/admin?denied=1");
  return user;
}
