import { db } from "@/lib/db";

/**
 * Serves uploaded images. An id never points at different bytes (edits
 * create a new upload), so responses are cached forever by browsers and the
 * CDN — Postgres is only hit on the first request per edge location.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-z0-9]{20,40}$/.test(id)) return new Response("Not found", { status: 404 });

  const media = await db.media.findUnique({
    where: { id },
    select: { data: true, mimeType: true },
  });
  if (!media) return new Response("Not found", { status: 404 });

  return new Response(Buffer.from(media.data), {
    headers: {
      "Content-Type": media.mimeType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
