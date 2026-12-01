import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Plus, Star, Users } from "lucide-react";
import { db } from "@/lib/db";
import { Badge, Card, EmptyState, FilterTabs, Flash, PageHeader, btn } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Leadership & staff" };

export default async function PeoplePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; deleted?: string }>;
}) {
  const sp = await searchParams;
  const type = sp.type === "FACULTY" ? "FACULTY" : "LEADERSHIP";
  const [people, counts] = await Promise.all([
    db.person.findMany({ where: { type }, orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }),
    db.person.groupBy({ by: ["type"], _count: true }),
  ]);
  const count = (t: string) => counts.find((c) => c.type === t)?._count ?? 0;

  const groups = new Map<string, typeof people>();
  for (const p of people) groups.set(p.group || "Ungrouped", [...(groups.get(p.group || "Ungrouped") ?? []), p]);

  return (
    <>
      <PageHeader
        title="Leadership & staff"
        description="The people on the Leadership and Faculty pages, grouped by team or department."
        actions={
          <Link href={`/admin/people/new?type=${type}`} className={btn.primary}>
            <Plus className="size-4" aria-hidden />
            Add person
          </Link>
        }
      />
      <Flash deleted={sp.deleted === "1"} />
      <FilterTabs
        active={type}
        tabs={[
          { label: "Leadership", href: "/admin/people", value: "LEADERSHIP", count: count("LEADERSHIP") },
          { label: "Faculty", href: "/admin/people?type=FACULTY", value: "FACULTY", count: count("FACULTY") },
        ]}
      />

      {people.length === 0 ? (
        <Card>
          <EmptyState icon={Users} title="Nobody here yet" action={<Link href={`/admin/people/new?type=${type}`} className={btn.primary}>Add person</Link>} />
        </Card>
      ) : (
        <div className="flex flex-col gap-8">
          {[...groups.entries()].map(([group, list]) => (
            <section key={group}>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{group}</h2>
              <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/admin/people/${p.id}`}
                      className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-3 transition-colors hover:border-primary/40"
                    >
                      <span className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-navy-900 font-display text-sm font-bold text-gold-400">
                        {p.imageUrl ? (
                          <Image src={p.imageUrl} alt="" fill sizes="56px" className="object-cover" />
                        ) : (
                          p.name.split(" ").map((w) => w[0]).slice(0, 2).join("")
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 truncate font-medium text-foreground">
                          {p.featured && <Star className="size-3.5 shrink-0 fill-gold-400 text-gold-500" aria-label="Featured" />}
                          {p.name}
                        </span>
                        <span className="block truncate text-sm text-muted-foreground">{p.role}</span>
                      </span>
                      {!p.isActive && <Badge>Hidden</Badge>}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
