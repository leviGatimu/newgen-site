import type { Metadata } from "next";
import Link from "next/link";
import { Megaphone, Pin, Plus } from "lucide-react";
import { db } from "@/lib/db";
import { Badge, Card, DataTable, EmptyState, Flash, PageHeader, btn, fmtDate } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Announcements" };

export default async function AnnouncementsPage({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  const { deleted } = await searchParams;
  const rows = await db.announcement.findMany({ orderBy: [{ pinned: "desc" }, { createdAt: "desc" }] });

  return (
    <>
      <PageHeader
        title="Announcements"
        description="Official notices on the Announcements page. Pin one to feature it."
        actions={
          <Link href="/admin/announcements/new" className={btn.primary}>
            <Plus className="size-4" aria-hidden />
            New announcement
          </Link>
        }
      />
      <Flash deleted={deleted === "1"} />
      <Card>
        {rows.length === 0 ? (
          <EmptyState icon={Megaphone} title="No announcements yet" action={<Link href="/admin/announcements/new" className={btn.primary}>New announcement</Link>} />
        ) : (
          <DataTable
            rows={rows}
            rowKey={(a) => a.id}
            href={(a) => `/admin/announcements/${a.id}`}
            columns={[
              {
                header: "Title",
                cell: (a) => (
                  <span className="inline-flex items-center gap-2">
                    {a.pinned && <Pin className="size-3.5 shrink-0 text-gold-600" aria-label="Pinned" />}
                    {a.title}
                  </span>
                ),
              },
              { header: "Category", cell: (a) => <span className="text-muted-foreground">{a.category}</span> },
              { header: "Status", cell: (a) => <Badge tone={a.status === "PUBLISHED" ? "green" : "gray"}>{a.status === "PUBLISHED" ? "Live" : "Draft"}</Badge> },
              { header: "Published", cell: (a) => <span className="text-muted-foreground">{fmtDate(a.publishedAt)}</span> },
            ]}
          />
        )}
      </Card>
    </>
  );
}
