import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Newspaper, Plus } from "lucide-react";
import { db } from "@/lib/db";
import type { Prisma } from "@/lib/generated/prisma/client";
import { Badge, Card, DataTable, EmptyState, FilterTabs, Flash, PageHeader, btn, fmtDate } from "@/components/admin/ui";

export const metadata: Metadata = { title: "News & blog" };

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; type?: string; deleted?: string }>;
}) {
  const sp = await searchParams;
  const status = sp.status === "DRAFT" || sp.status === "PUBLISHED" ? sp.status : undefined;
  const type = sp.type === "NEWS" || sp.type === "BLOG" ? sp.type : undefined;

  const where: Prisma.PostWhereInput = { ...(status && { status }), ...(type && { type }) };
  const [posts, counts] = await Promise.all([
    db.post.findMany({
      where,
      orderBy: [{ updatedAt: "desc" }],
      select: { id: true, title: true, slug: true, type: true, status: true, category: true, imageUrl: true, publishedAt: true, updatedAt: true },
    }),
    db.post.groupBy({ by: ["type"], _count: true }),
  ]);
  const count = (t: string) => counts.find((c) => c.type === t)?._count ?? 0;

  const tab = (label: string, q: string, value: string | undefined, n?: number) => ({
    label,
    href: q ? `/admin/posts?${q}` : "/admin/posts",
    value,
    count: n,
  });

  return (
    <>
      <PageHeader
        title="News & blog"
        description="Blog posts written by NGA, and press coverage that links to outside articles."
        actions={
          <Link href="/admin/posts/new" className={btn.primary}>
            <Plus className="size-4" aria-hidden />
            New post
          </Link>
        }
      />
      <Flash deleted={sp.deleted === "1"} />

      <FilterTabs
        active={type ?? status ?? "ALL"}
        tabs={[
          tab("All", "", "ALL", count("NEWS") + count("BLOG")),
          tab("Blog", "type=BLOG", "BLOG", count("BLOG")),
          tab("Press", "type=NEWS", "NEWS", count("NEWS")),
          tab("Drafts", "status=DRAFT", "DRAFT"),
        ]}
      />

      <Card>
        {posts.length === 0 ? (
          <EmptyState
            icon={Newspaper}
            title="Nothing here yet"
            description="Write a blog post, or add a press article about the school."
            action={<Link href="/admin/posts/new" className={btn.primary}>New post</Link>}
          />
        ) : (
          <DataTable
            rows={posts}
            rowKey={(p) => p.id}
            href={(p) => `/admin/posts/${p.id}`}
            columns={[
              {
                header: "Title",
                cell: (p) => (
                  <span className="flex items-center gap-3">
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
                      {p.imageUrl && <Image src={p.imageUrl} alt="" fill sizes="44px" className="object-cover" />}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate">{p.title}</span>
                      <span className="block truncate text-xs font-normal text-muted-foreground">{p.category}</span>
                    </span>
                  </span>
                ),
              },
              { header: "Type", cell: (p) => <Badge tone={p.type === "BLOG" ? "blue" : "gold"}>{p.type === "BLOG" ? "Blog" : "Press"}</Badge> },
              { header: "Status", cell: (p) => <Badge tone={p.status === "PUBLISHED" ? "green" : "gray"}>{p.status === "PUBLISHED" ? "Live" : "Draft"}</Badge> },
              { header: "Published", cell: (p) => <span className="text-muted-foreground">{fmtDate(p.publishedAt)}</span> },
            ]}
          />
        )}
      </Card>
    </>
  );
}
