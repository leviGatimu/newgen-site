/**
 * Browser-side prep for uploads. Vercel rejects request bodies over 4.5 MB,
 * so photos larger than that are downscaled to 2400px JPEG first. The server
 * re-encodes everything anyway (lib/media.ts), so no quality decision is
 * final here.
 */
const LIMIT = 4 * 1024 * 1024;
const EDGE = 2400;

export async function prepareForUpload(file: File): Promise<File> {
  if (file.size <= LIMIT || !file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, EDGE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.9));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    // e.g. HEIC the browser can't decode — let the server try.
    return file;
  }
}

export function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
