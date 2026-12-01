import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { AdminSidebar, MobileNav } from "./_components/sidebar";
import { UserMenu } from "./_components/user-menu";

/**
 * The authorisation boundary for the whole panel.
 *
 * Middleware only checks that a cookie is present; this resolves it against
 * the database and is what actually keeps unauthenticated users out. Every
 * page under this layout is therefore guarded by default — a new admin route
 * cannot forget to check. (Server actions re-check via lib/admin/guard.ts.)
 */
export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  const [messages, applications] = await Promise.all([
    db.contactMessage.count({ where: { status: "NEW" } }),
    db.application.count({ where: { status: "NEW" } }),
  ]);
  const counts = { messages, applications };

  return (
    <div className="flex min-h-dvh">
      <AdminSidebar role={user.role} counts={counts} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-surface/90 px-4 backdrop-blur sm:px-6">
          <MobileNav role={user.role} counts={counts} />
          <div className="ml-auto">
            <UserMenu name={user.name} email={user.email} role={user.role} />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
