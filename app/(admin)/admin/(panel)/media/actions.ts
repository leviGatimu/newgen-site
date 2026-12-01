"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/activity";
import { mediaUrl, storeUpload, UploadError } from "@/lib/media";

export type MediaItem = {
  id: string;
  url: string;
  filename: string;
  width: number;
  height: number;
  size: number;
  alt: string;
};

export type UploadResult = { items: MediaItem[]; errors: string[] };

export async function uploadMedia(formData: FormData): Promise<UploadResult> {
  const user = await requireUser();
  const files = formData.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  const items: MediaItem[] = [];
  const errors: string[] = [];

  // Sequential on purpose: sharp is CPU-heavy and this runs in one function.
  for (const file of files.slice(0, 12)) {
    try {
      const m = await storeUpload(file, { userId: user.id });
      items.push({ id: m.id, url: m.url, filename: m.filename, width: m.width, height: m.height, size: m.size, alt: m.alt });
    } catch (e) {
      if (e instanceof UploadError) errors.push(e.message);
      else throw e;
    }
  }
  if (files.length > 12) errors.push("Only the first 12 files were uploaded — upload the rest in another batch.");

  if (items.length > 0) {
    await logActivity({
      userId: user.id,
      action: "uploaded",
      entity: "media",
      summary: items.length === 1 ? items[0].filename : `${items.length} images`,
    });
    revalidatePath("/admin/media");
  }
  return { items, errors };
}

/** Newest first, for the image picker. */
export async function listMedia(query = ""): Promise<MediaItem[]> {
  await requireUser();
  const q = query.trim();
  const rows = await db.media.findMany({
    where: q ? { OR: [{ filename: { contains: q, mode: "insensitive" } }, { alt: { contains: q, mode: "insensitive" } }] } : undefined,
    orderBy: { createdAt: "desc" },
    take: 60,
    select: { id: true, filename: true, width: true, height: true, size: true, alt: true },
  });
  return rows.map((r) => ({ ...r, url: mediaUrl(r.id) }));
}

export async function updateMediaAlt(id: string, alt: string) {
  await requireUser();
  await db.media.update({ where: { id }, data: { alt: alt.trim().slice(0, 300) } });
  revalidatePath("/admin/media");
}

/** Every content field that can hold an image URL, for the in-use check. */
async function usages(url: string) {
  const [posts, people, testimonials, partners] = await Promise.all([
    db.post.findMany({ where: { imageUrl: url }, select: { title: true } }),
    db.person.findMany({ where: { imageUrl: url }, select: { name: true } }),
    db.testimonial.findMany({ where: { imageUrl: url }, select: { name: true } }),
    db.partner.findMany({ where: { logoUrl: url }, select: { name: true } }),
  ]);
  return [
    ...posts.map((p) => `post “${p.title}”`),
    ...people.map((p) => `person “${p.name}”`),
    ...testimonials.map((t) => `testimonial by ${t.name}`),
    ...partners.map((p) => `partner “${p.name}”`),
  ];
}

export async function deleteMedia(id: string): Promise<{ error?: string }> {
  const user = await requireUser();
  const used = await usages(mediaUrl(id));
  if (used.length > 0) {
    return { error: `Still used by ${used.slice(0, 3).join(", ")}${used.length > 3 ? ` and ${used.length - 3} more` : ""}. Replace it there first.` };
  }
  const m = await db.media.delete({ where: { id }, select: { filename: true } }).catch(() => null);
  if (m) await logActivity({ userId: user.id, action: "deleted", entity: "media", entityId: id, summary: m.filename });
  revalidatePath("/admin/media");
  return {};
}
