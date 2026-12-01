import type { Metadata } from "next";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/admin/guard";
import { Card, PageHeader, fmtDateTime, timeAgo } from "@/components/admin/ui";
import { PasswordForm, ProfileForm, SignOutOthersForm } from "./account-forms";

export const metadata: Metadata = { title: "My account" };

function device(ua: string | null) {
  if (!ua) return "Unknown device";
  const os = /iPhone|iPad/.test(ua) ? "iPhone/iPad" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS/.test(ua) ? "Mac" : "Computer";
  const browser = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : /Firefox\//.test(ua) ? "Firefox" : "Browser";
  return `${browser} on ${os}`;
}

export default async function AccountPage() {
  const user = await requireUser();
  const [me, sessions] = await Promise.all([
    db.adminUser.findUnique({ where: { id: user.id }, select: { lastLoginAt: true, createdAt: true } }),
    db.session.findMany({ where: { userId: user.id, expiresAt: { gt: new Date() } }, orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <>
      <PageHeader title="My account" description={`${user.email} · ${user.role === "OWNER" ? "Owner" : "Editor"} · member since ${fmtDateTime(me?.createdAt)}`} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6 sm:p-8">
          <h2 className="font-display text-lg font-semibold">Profile</h2>
          <div className="mt-5">
            <ProfileForm name={user.name} />
          </div>
        </Card>
        <Card className="p-6 sm:p-8">
          <h2 className="font-display text-lg font-semibold">Password</h2>
          <div className="mt-5">
            <PasswordForm />
          </div>
        </Card>
        <Card className="p-6 sm:p-8 lg:col-span-2">
          <h2 className="font-display text-lg font-semibold">Signed-in devices</h2>
          <p className="mt-1 text-sm text-muted-foreground">Sessions last 7 days. If you lose a device, sign it out here.</p>
          <ul className="mt-5 divide-y divide-border">
            {sessions.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <span className="text-foreground">{device(s.userAgent)}</span>
                <span className="text-muted-foreground">signed in {timeAgo(s.createdAt)}</span>
              </li>
            ))}
          </ul>
          {sessions.length > 1 && (
            <div className="mt-5">
              <SignOutOthersForm />
            </div>
          )}
        </Card>
      </div>
    </>
  );
}
