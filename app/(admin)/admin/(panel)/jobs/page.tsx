import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Plus } from "lucide-react";
import { db } from "@/lib/db";
import { Badge, Card, DataTable, EmptyState, Flash, PageHeader, btn } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Careers" };

export default async function JobsPage({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  const { deleted } = await searchParams;
  const jobs = await db.job.findMany({ orderBy: [{ status: "asc" }, { sortOrder: "asc" }, { createdAt: "desc" }] });

  return (
    <>
      <PageHeader
        title="Careers"
        description="Open positions listed on /about/careers. Close a role to hide it without deleting it."
        actions={
          <Link href="/admin/jobs/new" className={btn.primary}>
            <Plus className="size-4" aria-hidden />
            New opening
          </Link>
        }
      />
      <Flash deleted={deleted === "1"} />
      <Card>
        {jobs.length === 0 ? (
          <EmptyState icon={Briefcase} title="No openings" description="When a role is open, add it here and it appears on the Careers page." />
        ) : (
          <DataTable
            rows={jobs}
            rowKey={(j) => j.id}
            href={(j) => `/admin/jobs/${j.id}`}
            columns={[
              { header: "Role", cell: (j) => j.title },
              { header: "Type", cell: (j) => <span className="text-muted-foreground">{j.type}</span> },
              { header: "Location", cell: (j) => <span className="text-muted-foreground">{j.location}</span> },
              { header: "Status", cell: (j) => <Badge tone={j.status === "OPEN" ? "green" : "gray"}>{j.status === "OPEN" ? "Open" : "Closed"}</Badge> },
            ]}
          />
        )}
      </Card>
    </>
  );
}
