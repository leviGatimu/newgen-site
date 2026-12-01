import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/ui";
import { ResourceForm } from "@/components/admin/resource-form";
import { createPerson } from "../actions";
import { personFields, personGroups } from "../config";

export const metadata: Metadata = { title: "Add person" };

export default async function NewPersonPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  return (
    <>
      <PageHeader title="Add person" back={{ href: "/admin/people", label: "Leadership & staff" }} />
      <ResourceForm
        action={createPerson}
        fields={personFields(await personGroups())}
        initial={{ type: type === "FACULTY" ? "FACULTY" : "LEADERSHIP", isActive: true, sortOrder: "0" }}
        submitLabel="Add person"
        cancelHref="/admin/people"
      />
    </>
  );
}
