"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Image from "next/image";
import { ImageIcon, Loader2, Search, Upload, X } from "lucide-react";
import {
  listMedia,
  uploadMedia,
  type MediaItem,
} from "@/app/(admin)/admin/(panel)/media/actions";
import { prepareForUpload } from "./upload";
import { btn } from "./ui";
import { cn } from "@/lib/utils";

/**
 * Image input for admin forms. Submits a plain string (`name`) holding a
 * /media/… path, a /images/… path or an https URL. Pick from the library,
 * upload a new file, or paste a path.
 */
export function ImageField({
  name,
  defaultValue = "",
  invalid,
}: {
  name: string;
  defaultValue?: string;
  invalid?: boolean;
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [uploading, startUpload] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const previewable = value.startsWith("/") || value.startsWith("https://");

  function onFile(file: File | undefined) {
    if (!file) return;
    setError(null);
    startUpload(async () => {
      const fd = new FormData();
      fd.append("files", await prepareForUpload(file));
      const res = await uploadMedia(fd);
      if (res.items[0]) setValue(res.items[0].url);
      if (res.errors[0]) setError(res.errors[0]);
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <input type="hidden" name={name} value={value} />
      <div
        className={cn(
          "relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-dashed bg-muted",
          invalid ? "border-error" : "border-border-strong",
        )}
      >
        {value && previewable ? (
          <>
            {/* unoptimized: admins paste arbitrary paths; don't route them through the optimizer. */}
            <Image src={value} alt="" fill unoptimized sizes="320px" className="object-cover" />
            <button
              type="button"
              onClick={() => setValue("")}
              className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-navy-950/70 text-white transition-colors hover:bg-navy-950"
              aria-label="Remove image"
            >
              <X className="size-4" />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            {uploading ? <Loader2 className="size-6 animate-spin" /> : <ImageIcon className="size-6" />}
            <span className="text-xs">{uploading ? "Uploading…" : "No image"}</span>
          </div>
        )}
        {uploading && value && (
          <div className="absolute inset-0 grid place-items-center bg-white/70">
            <Loader2 className="size-6 animate-spin text-primary" />
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" className={cn(btn.secondary, "h-9 px-4")} onClick={() => setOpen(true)}>
          <ImageIcon className="size-4" aria-hidden />
          Library
        </button>
        <button
          type="button"
          className={cn(btn.secondary, "h-9 px-4")}
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
        >
          <Upload className="size-4" aria-hidden />
          Upload
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            onFile(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="…or paste a path, e.g. /images/news-1.jpg"
        aria-label="Image path"
        className="h-9 rounded-lg border border-border bg-surface px-3 font-mono text-xs text-foreground outline-none focus-visible:border-primary"
      />
      {error && <p role="alert" className="text-xs font-medium text-error">{error}</p>}

      {open && (
        <MediaPicker
          onClose={() => setOpen(false)}
          onPick={(m) => {
            setValue(m.url);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

export function MediaPicker({
  onClose,
  onPick,
}: {
  onClose: () => void;
  onPick: (m: MediaItem) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    let live = true;
    const t = setTimeout(() => {
      listMedia(query).then((rows) => live && setItems(rows));
    }, 200);
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, [query]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
      className="m-auto w-[min(56rem,calc(100vw-2rem))] rounded-2xl bg-surface p-0 text-foreground shadow-2xl backdrop:bg-navy-950/60"
    >
      <div className="flex items-center gap-3 border-b border-border p-4">
        <Search className="size-4 text-muted-foreground" aria-hidden />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the media library…"
          className="h-9 flex-1 bg-transparent text-sm outline-none"
        />
        <button type="button" onClick={() => dialogRef.current?.close()} className={btn.ghost} aria-label="Close">
          <X className="size-4" />
        </button>
      </div>
      <div className="max-h-[65vh] overflow-y-auto p-4">
        {items === null ? (
          <div className="grid place-items-center py-16">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : items.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground">
            {query ? "No images match." : "The library is empty — use Upload to add images."}
          </p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {items.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => onPick(m)}
                  className="group w-full overflow-hidden rounded-xl border border-border text-left transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span className="relative block aspect-[4/3] bg-muted">
                    <Image src={m.url} alt={m.alt} fill sizes="200px" className="object-cover" />
                  </span>
                  <span className="block truncate px-2.5 py-2 text-xs text-muted-foreground group-hover:text-foreground">
                    {m.filename}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
