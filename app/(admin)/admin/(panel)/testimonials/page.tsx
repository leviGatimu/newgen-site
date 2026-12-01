import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Quote } from "lucide-react";
import { db } from "@/lib/db";
import { Badge, Card, EmptyState, Flash, PageHeader, btn } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Testimonials" };

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  const { deleted } = await searchParams;
  const rows = await db.testimonial.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });

  return (
    <>
      <PageHeader
        title="Testimonials"
        description="Quotes from parents, students and graduates in the homepage carousel. The section hides itself when none are active."
        actions={
          <Link href="/admin/testimonials/new" className={btn.primary}>
            <Plus className="size-4" aria-hidden />
            New testimonial
          </Link>
        }
      />
      <Flash deleted={deleted === "1"} />
      {rows.length === 0 ? (
        <Card>
          <EmptyState icon={Quote} title="No testimonials" description="Add real quotes from families and graduates." />
        </Card>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {rows.map((t) => (
            <li key={t.id}>
              <Link href={`/admin/testimonials/${t.id}`} className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/40">
                <p className="line-clamp-4 text-pretty text-foreground">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-auto flex items-center justify-between gap-3">
                  <span className="text-sm">
                    <span className="font-medium text-foreground">{t.name}</span>
                    <span className="text-muted-foreground"> · {t.role}</span>
                  </span>
                  <Badge tone={t.isActive ? "green" : "gray"}>{t.isActive ? "Shown" : "Hidden"}</Badge>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
