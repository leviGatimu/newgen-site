import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { db } from "@/lib/db";
import { requireOwner } from "@/lib/admin/guard";
import { Badge, Card, DataTable, PageHeader, btn, timeAgo } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Admin users" };

export default async function UsersPage() {
  const me = await requireOwner();
  const users = await db.adminUser.findMany({
    orderBy: [{ isActive: "desc" }, { role: "asc" }, { name: "asc" }],
    select: { id: true, name: true, email: true, role: true, isActive: true, lastLoginAt: true },
  });

  return (
    <>
      <PageHeader
        title="Admin users"
        description="Everyone who can sign in to this admin. Only owners see this page."
        actions={
          <Link href="/admin/users/new" className={btn.primary}>
            <Plus className="size-4" aria-hidden />
            Add admin
          </Link>
        }
      />
      <Card>
        <DataTable
          rows={users}
          rowKey={(u) => u.id}
          href={(u) => `/admin/users/${u.id}`}
          columns={[
            {
              header: "Name",
              cell: (u) => (
                <span>
                  {u.name}
                  {u.id === me.id && <span className="ml-2 text-xs font-normal text-muted-foreground">(you)</span>}
                  <span className="block text-xs font-normal text-muted-foreground">{u.email}</span>
                </span>
              ),
            },
            { header: "Access", cell: (u) => <Badge tone={u.role === "OWNER" ? "gold" : "blue"}>{u.role === "OWNER" ? "Owner" : "Editor"}</Badge> },
            { header: "Status", cell: (u) => <Badge tone={u.isActive ? "green" : "gray"}>{u.isActive ? "Active" : "Deactivated"}</Badge> },
            { header: "Last sign-in", cell: (u) => <span className="text-muted-foreground">{u.lastLoginAt ? timeAgo(u.lastLoginAt) : "Never"}</span> },
          ]}
        />
      </Card>
    </>
  );
}
