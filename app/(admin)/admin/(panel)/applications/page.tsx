import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import { db } from "@/lib/db";
import { Badge, Card, DataTable, EmptyState, FilterTabs, Flash, PageHeader, btn, timeAgo } from "@/components/admin/ui";
import { APPLICATION_STATUSES, statusMeta, type ApplicationStatus } from "./status";

export const metadata: Metadata = { title: "Applications" };

export default async function ApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; deleted?: string }>;
}) {
  const sp = await searchParams;
  const status = APPLICATION_STATUSES.includes(sp.status as ApplicationStatus) ? (sp.status as ApplicationStatus) : undefined;

  const [rows, counts] = await Promise.all([
    db.application.findMany({ where: status ? { status } : undefined, orderBy: { createdAt: "desc" }, take: 500 }),
    db.application.groupBy({ by: ["status"], _count: true }),
  ]);
  const count = (s: string) => counts.find((c) => c.status === s)?._count ?? 0;
  const total = counts.reduce((n, c) => n + c._count, 0);

  return (
    <>
      <PageHeader
        title="Applications"
        description="Applications submitted through the online form on /admissions/apply."
        actions={
          <a href={`/admin/applications/export${status ? `?status=${status}` : ""}`} className={btn.secondary}>
            <Download className="size-4" aria-hidden />
            Export CSV
          </a>
        }
      />
      <Flash deleted={sp.deleted === "1"} />
      <FilterTabs
        active={status ?? "ALL"}
        tabs={[
          { label: "All", href: "/admin/applications", value: "ALL", count: total },
          ...APPLICATION_STATUSES.map((s) => ({ label: statusMeta[s].label, href: `/admin/applications?status=${s}`, value: s, count: count(s) })),
        ]}
      />
      <Card>
        {rows.length === 0 ? (
          <EmptyState
            icon={FileText}
            title={status ? `No ${statusMeta[status].label.toLowerCase()} applications` : "No applications yet"}
            description={status ? undefined : "When a family applies online, the application appears here."}
          />
        ) : (
          <DataTable
            rows={rows}
            rowKey={(a) => a.id}
            href={(a) => `/admin/applications/${a.id}`}
            columns={[
              { header: "Student", cell: (a) => a.studentName },
              { header: "Applying for", cell: (a) => <span className="text-muted-foreground">{a.yearGroup}</span> },
              { header: "Parent", cell: (a) => <span className="text-muted-foreground">{a.parentName}</span> },
              { header: "Received", cell: (a) => <span className="whitespace-nowrap text-muted-foreground">{timeAgo(a.createdAt)}</span> },
              { header: "Status", cell: (a) => <Badge tone={statusMeta[a.status].tone}>{statusMeta[a.status].label}</Badge> },
            ]}
          />
        )}
      </Card>
    </>
  );
}
