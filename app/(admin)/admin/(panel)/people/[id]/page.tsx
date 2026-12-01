import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { deletePerson, updatePerson } from "../actions";
import { personFields, personGroups } from "../config";

export const metadata: Metadata = { title: "Edit person" };

export default async function EditPersonPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;
  const p = await db.person.findUnique({ where: { id } });
  if (!p) notFound();

  return (
    <>
      <PageHeader
        title={p.name}
        description={p.role}
        back={{ href: p.type === "FACULTY" ? "/admin/people?type=FACULTY" : "/admin/people", label: "Leadership & staff" }}
        actions={<DeleteButton action={deletePerson.bind(null, p.id)} what={p.name} />}
      />
      <ResourceForm
        action={updatePerson.bind(null, p.id)}
        fields={personFields(await personGroups())}
        justCreated={saved === "1"}
        cancelHref="/admin/people"
        viewHref={p.isActive ? (p.type === "FACULTY" ? "/about/faculty" : "/about/leadership") : undefined}
        initial={{
          name: p.name,
          role: p.role,
          type: p.type,
          group: p.group,
          bio: p.bio ?? "",
          imageUrl: p.imageUrl ?? "",
          featured: p.featured,
          isActive: p.isActive,
          sortOrder: String(p.sortOrder),
        }}
      />
    </>
  );
}
