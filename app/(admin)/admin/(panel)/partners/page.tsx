import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Handshake, Plus } from "lucide-react";
import { db } from "@/lib/db";
import { Badge, Card, EmptyState, Flash, PageHeader, btn } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Partners" };

export default async function PartnersPage({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  const { deleted } = await searchParams;
  const rows = await db.partner.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });

  return (
    <>
      <PageHeader
        title="Partners"
        description="Logos in the scrolling partner strip on the homepage and Coding Academy page."
        actions={
          <Link href="/admin/partners/new" className={btn.primary}>
            <Plus className="size-4" aria-hidden />
            Add partner
          </Link>
        }
      />
      <Flash deleted={deleted === "1"} />
      {rows.length === 0 ? (
        <Card>
          <EmptyState icon={Handshake} title="No partners yet" />
        </Card>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {rows.map((p) => (
            <li key={p.id}>
              <Link href={`/admin/partners/${p.id}`} className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-primary/40">
                <span className="relative block h-28 bg-white">
                  {p.logoUrl && <Image src={p.logoUrl} alt="" fill sizes="220px" className="object-contain p-5" />}
                </span>
                <span className="flex items-center justify-between gap-2 border-t border-border px-4 py-3">
                  <span className="truncate text-sm font-medium text-foreground">{p.name}</span>
                  {!p.isActive && <Badge>Hidden</Badge>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
