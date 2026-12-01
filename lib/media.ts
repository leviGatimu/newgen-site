import "server-only";

import sharp from "sharp";
import { db } from "@/lib/db";

/**
 * Image storage. Uploads are normalised here (auto-rotated, resized to fit
 * 1600px, re-encoded as WebP, metadata stripped) and stored in Postgres.
 * Everything else reads images through `mediaUrl()` / the /media route, so
 * moving to blob storage later means changing only this file and that route.
 */

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const MAX_EDGE = 1600;
// Raster formats only. SVG is refused: it can carry script, and these files
// are served from the site's own origin.
const ACCEPTED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/heic", "image/heif"]);

export function mediaUrl(id: string) {
  return `/media/${id}`;
}

export class UploadError extends Error {}

export async function storeUpload(file: File, opts: { userId: string; alt?: string }) {
  if (!ACCEPTED.has(file.type)) {
    throw new UploadError(`${file.name}: only JPEG, PNG, WebP, GIF or HEIC images can be uploaded.`);
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new UploadError(`${file.name}: the file is larger than 8 MB.`);
  }

  let out: { data: Buffer; info: sharp.OutputInfo };
  try {
    out = await sharp(Buffer.from(await file.arrayBuffer()), { failOn: "error" })
      .rotate() // honour EXIF orientation, then EXIF is dropped below
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });
  } catch {
    throw new UploadError(`${file.name}: this file could not be read as an image.`);
  }

  const name = file.name.replace(/\.[^.]+$/, "").slice(0, 120) || "image";
  const media = await db.media.create({
    data: {
      filename: `${name}.webp`,
      mimeType: "image/webp",
      width: out.info.width,
      height: out.info.height,
      size: out.info.size,
      alt: opts.alt?.slice(0, 300) ?? "",
      data: new Uint8Array(out.data),
      uploadedById: opts.userId,
    },
    select: { id: true, filename: true, width: true, height: true, size: true, alt: true, createdAt: true },
  });
  return { ...media, url: mediaUrl(media.id) };
}
