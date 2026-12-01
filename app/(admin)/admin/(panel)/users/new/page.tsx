import type { Metadata } from "next";
import { requireOwner } from "@/lib/admin/guard";
import { Card, PageHeader } from "@/components/admin/ui";
import { NewAdminForm } from "../user-forms";

export const metadata: Metadata = { title: "Add admin" };

export default async function NewAdminPage() {
  await requireOwner();
  return (
    <>
      <PageHeader title="Add admin" back={{ href: "/admin/users", label: "Admin users" }} description="A temporary password is generated for them. You'll see it once, so you can send it privately." />
      <Card className="max-w-xl p-6 sm:p-8">
        <NewAdminForm />
      </Card>
    </>
  );
}
