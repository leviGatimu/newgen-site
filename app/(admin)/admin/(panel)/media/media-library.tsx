"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Check, Copy, Loader2, Trash2, UploadCloud } from "lucide-react";
import { btn } from "@/components/admin/ui";
import { formatBytes, prepareForUpload } from "@/components/admin/upload";
import { cn } from "@/lib/utils";
import { deleteMedia, updateMediaAlt, uploadMedia, type MediaItem } from "./actions";

export function MediaLibrary({ items }: { items: MediaItem[] }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, startUpload] = useTransition();
  const [errors, setErrors] = useState<string[]>([]);
  const [selected, setSelected] = useState<MediaItem | null>(null);

  function upload(files: FileList | File[]) {
    const list = [...files].filter((f) => f.type.startsWith("image/"));
    if (list.length === 0) return;
    setErrors([]);
    startUpload(async () => {
      const fd = new FormData();
      for (const f of list) fd.append("files", await prepareForUpload(f));
      const res = await uploadMedia(fd);
      setErrors(res.errors);
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          upload(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors",
          dragging ? "border-primary bg-primary/5" : "border-border-strong bg-surface",
        )}
      >
        {uploading ? <Loader2 className="size-8 animate-spin text-primary" /> : <UploadCloud className="size-8 text-muted-foreground" />}
        <p className="font-medium text-foreground">{uploading ? "Uploading and optimising…" : "Drop photos here"}</p>
        <p className="text-sm text-muted-foreground">JPEG, PNG, WebP or HEIC, up to 12 at a time. Images are resized and compressed automatically.</p>
        <button type="button" className={btn.secondary} disabled={uploading} onClick={() => inputRef.current?.click()}>
          Choose files
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files) upload(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {errors.length > 0 && (
        <ul role="alert" className="flex flex-col gap-1 rounded-xl bg-error/10 px-4 py-3 text-sm text-error">
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}

      {items.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">No images yet. Uploaded images can be used anywhere on the site.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                onClick={() => setSelected(m)}
                className="group w-full overflow-hidden rounded-2xl border border-border bg-surface text-left transition-colors hover:border-primary/50"
              >
                <span className="relative block aspect-square bg-muted">
                  <Image src={m.url} alt={m.alt} fill sizes="240px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </span>
                <span className="block px-3 py-2.5">
                  <span className="block truncate text-xs font-medium text-foreground">{m.filename}</span>
                  <span className="block text-[11px] text-muted-foreground">
                    {m.width}×{m.height} · {formatBytes(m.size)}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {selected && <MediaDetails item={selected} onClose={() => setSelected(null)} onChanged={() => router.refresh()} />}
    </div>
  );
}

function MediaDetails({ item, onClose, onChanged }: { item: MediaItem; onClose: () => void; onChanged: () => void }) {
  const [alt, setAlt] = useState(item.alt);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const [confirm, setConfirm] = useState(false);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={item.filename}>
      <button type="button" aria-label="Close" className="absolute inset-0 bg-navy-950/60" onClick={onClose} />
      <div className="relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-surface shadow-2xl md:grid-cols-[1.3fr_1fr]">
        <div className="relative min-h-64 bg-muted">
          <Image src={item.url} alt={alt} fill sizes="600px" className="object-contain" />
        </div>
        <div className="flex flex-col gap-5 overflow-y-auto p-6">
          <div>
            <p className="break-all font-medium text-foreground">{item.filename}</p>
            <p className="text-sm text-muted-foreground">
              {item.width}×{item.height} px · {formatBytes(item.size)}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">Image path</span>
            <div className="flex gap-2">
              <code className="flex-1 truncate rounded-lg bg-muted px-3 py-2 text-xs">{item.url}</code>
              <button
                type="button"
                className={cn(btn.secondary, "h-9 px-3")}
                onClick={() => {
                  navigator.clipboard.writeText(item.url);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                }}
              >
                {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
                <span className="sr-only">Copy</span>
              </button>
            </div>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">Description (alt text)</span>
            <textarea
              value={alt}
              onChange={(e) => setAlt(e.target.value)}
              rows={3}
              placeholder="Describe the photo for people using screen readers."
              className="rounded-lg border border-border bg-surface p-3 text-sm outline-none focus-visible:border-primary"
            />
            <button
              type="button"
              disabled={pending || alt === item.alt}
              className={cn(btn.secondary, "self-start")}
              onClick={() =>
                start(async () => {
                  await updateMediaAlt(item.id, alt);
                  onChanged();
                })
              }
            >
              Save description
            </button>
          </label>

          {error && <p role="alert" className="rounded-lg bg-error/10 p-3 text-sm text-error">{error}</p>}

          <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-5">
            {confirm ? (
              <>
                <span className="text-sm text-foreground">Delete this image?</span>
                <button
                  type="button"
                  className={btn.danger}
                  disabled={pending}
                  onClick={() =>
                    start(async () => {
                      const res = await deleteMedia(item.id);
                      if (res.error) {
                        setError(res.error);
                        setConfirm(false);
                      } else {
                        onChanged();
                        onClose();
                      }
                    })
                  }
                >
                  Yes, delete
                </button>
                <button type="button" className={btn.ghost} onClick={() => setConfirm(false)}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button type="button" className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm text-muted-foreground hover:border-error hover:text-error" onClick={() => setConfirm(true)}>
                  <Trash2 className="size-4" aria-hidden />
                  Delete
                </button>
                <button type="button" className={cn(btn.ghost, "ml-auto")} onClick={onClose}>
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
