import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireOwner } from "@/lib/admin/guard";
import { Card, PageHeader, fmtDateTime } from "@/components/admin/ui";
import { EditAdminForm } from "../user-forms";

export const metadata: Metadata = { title: "Edit admin" };

export default async function EditAdminPage({ params }: { params: Promise<{ id: string }> }) {
  const me = await requireOwner();
  const { id } = await params;
  const u = await db.adminUser.findUnique({ where: { id } });
  if (!u) notFound();

  return (
    <>
      <PageHeader
        title={u.name}
        back={{ href: "/admin/users", label: "Admin users" }}
        description={`${u.email} · added ${fmtDateTime(u.createdAt)} · last sign-in ${fmtDateTime(u.lastLoginAt)}`}
      />
      <Card className="max-w-xl p-6 sm:p-8">
        <EditAdminForm id={u.id} name={u.name} email={u.email} role={u.role} isActive={u.isActive} isSelf={u.id === me.id} />
      </Card>
    </>
  );
}
