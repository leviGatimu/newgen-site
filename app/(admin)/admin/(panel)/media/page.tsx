import type { Metadata } from "next";
import { db } from "@/lib/db";
import { mediaUrl } from "@/lib/media";
import { PageHeader } from "@/components/admin/ui";
import { formatBytes } from "@/components/admin/upload";
import { MediaLibrary } from "./media-library";

export const metadata: Metadata = { title: "Media library" };

export default async function MediaPage() {
  const [rows, agg] = await Promise.all([
    db.media.findMany({
      orderBy: { createdAt: "desc" },
      take: 300,
      select: { id: true, filename: true, width: true, height: true, size: true, alt: true },
    }),
    db.media.aggregate({ _sum: { size: true }, _count: true }),
  ]);
  const items = rows.map((r) => ({ ...r, url: mediaUrl(r.id) }));

  return (
    <>
      <PageHeader
        title="Media library"
        description={`${agg._count} image${agg._count === 1 ? "" : "s"} · ${formatBytes(agg._sum.size ?? 0)} used. Images uploaded here can be used for posts, people, partners and more.`}
      />
      <MediaLibrary items={items} />
    </>
  );
}
