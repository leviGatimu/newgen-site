"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormSubmit } from "@/lib/use-form-submit";
import Link from "next/link";
import { AlertCircle, Check, ExternalLink } from "lucide-react";
import type { FormState } from "@/lib/admin/form";
import { ImageField } from "./image-field";
import { btn } from "./ui";
import { cn } from "@/lib/utils";

/**
 * Config-driven editor used by every content section. A section declares its
 * fields as plain data (serialisable, so a server page can pass them), and
 * this renders the layout, validation messages, slug syncing, a sticky save
 * bar, saved feedback and an unsaved-changes guard.
 */

export type FieldDef = {
  name: string;
  label: string;
  kind:
    | "text"
    | "textarea"
    | "richtext"
    | "select"
    | "checkbox"
    | "number"
    | "datetime"
    | "date"
    | "image"
    | "url"
    | "email"
    | "slug";
  hint?: string;
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  rows?: number;
  /** Render in the right-hand settings column. */
  side?: boolean;
  /** For `slug`: the field it follows until edited by hand. */
  slugFrom?: string;
  /** Datalist suggestions for free-text fields (e.g. existing categories). */
  suggestions?: string[];
};

export type FormValues = Record<string, string | boolean | undefined>;

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 120);
}

const inputClass =
  "h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30 aria-[invalid=true]:border-error";
const areaClass =
  "w-full rounded-lg border border-border bg-surface p-3.5 text-sm leading-relaxed text-foreground outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30 aria-[invalid=true]:border-error";

function SaveButton({ label, pending }: { label: string; pending: boolean }) {
  return (
    <button type="submit" disabled={pending} className={btn.primary}>
      {pending ? "Saving…" : label}
    </button>
  );
}

export function ResourceForm({
  action,
  fields,
  initial = {},
  submitLabel = "Save changes",
  cancelHref,
  viewHref,
  justCreated = false,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  fields: FieldDef[];
  initial?: FormValues;
  submitLabel?: string;
  cancelHref: string;
  /** "View on site" link for published items. */
  viewHref?: string;
  /** Show the saved banner after a create → redirect. */
  justCreated?: boolean;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(action, {});
  const onSubmit = useFormSubmit(formAction);
  const [dirty, setDirty] = useState(false);
  // A successful save clears "dirty" — adjusted during render (React's
  // "storing information from previous renders" pattern), not in an effect.
  const [seenSaved, setSeenSaved] = useState(state.saved);
  if (state.saved !== seenSaved) {
    setSeenSaved(state.saved);
    setDirty(false);
  }
  const err = state.fieldErrors ?? {};

  // Slug follows its source until the user edits it (or it already had a value).
  const slugField = fields.find((f) => f.kind === "slug");
  const [slug, setSlug] = useState(String(initial[slugField?.name ?? ""] ?? ""));
  const slugTouched = useRef(Boolean(slug));

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const hasErrors = Boolean(state.error) || Object.keys(err).length > 0;
  // "Saved" stays until the next edit.
  const showSaved = Boolean(state.saved || justCreated) && !dirty;

  function render(f: FieldDef) {
    const id = `f-${f.name}`;
    const invalid = Boolean(err[f.name]);
    const def = initial[f.name];

    let control: React.ReactNode;
    switch (f.kind) {
      case "textarea":
      case "richtext":
        control = (
          <textarea
            id={id}
            name={f.name}
            rows={f.rows ?? (f.kind === "richtext" ? 16 : 4)}
            required={f.required}
            defaultValue={String(def ?? "")}
            placeholder={f.placeholder}
            aria-invalid={invalid}
            className={cn(areaClass, f.kind === "richtext" && "font-[inherit]")}
          />
        );
        break;
      case "select":
        control = (
          <select id={id} name={f.name} defaultValue={String(def ?? f.options?.[0]?.value ?? "")} aria-invalid={invalid} className={inputClass}>
            {f.options?.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        );
        break;
      case "checkbox":
        return (
          <label key={f.name} className="flex cursor-pointer items-start gap-3 rounded-lg p-1">
            <input
              type="checkbox"
              name={f.name}
              defaultChecked={def === true || def === "true"}
              className="mt-0.5 size-4 rounded accent-[var(--primary)]"
            />
            <span>
              <span className="block text-sm font-medium text-foreground">{f.label}</span>
              {f.hint && <span className="mt-0.5 block text-xs text-muted-foreground">{f.hint}</span>}
            </span>
          </label>
        );
      case "image":
        control = <ImageField name={f.name} defaultValue={String(def ?? "")} invalid={invalid} />;
        break;
      case "slug":
        control = (
          <div className="flex items-center rounded-lg border border-border bg-surface focus-within:border-primary">
            <span className="pl-3.5 font-mono text-xs text-muted-foreground">/</span>
            <input
              id={id}
              name={f.name}
              value={slug}
              required
              onChange={(e) => {
                slugTouched.current = true;
                setSlug(e.target.value);
              }}
              aria-invalid={invalid}
              className="h-11 w-full bg-transparent px-1.5 font-mono text-sm text-foreground outline-none"
            />
          </div>
        );
        break;
      default: {
        const type =
          f.kind === "number" ? "number" : f.kind === "datetime" ? "datetime-local" : f.kind === "date" ? "date" : f.kind === "email" ? "email" : "text";
        const isSlugSource = slugField?.slugFrom === f.name;
        control = (
          <>
            <input
              id={id}
              name={f.name}
              type={type}
              required={f.required}
              defaultValue={String(def ?? "")}
              placeholder={f.placeholder ?? (f.kind === "url" ? "/page-path or https://…" : undefined)}
              aria-invalid={invalid}
              list={f.suggestions?.length ? `${id}-list` : undefined}
              onChange={isSlugSource ? (e) => !slugTouched.current && setSlug(slugify(e.target.value)) : undefined}
              className={inputClass}
            />
            {f.suggestions?.length ? (
              <datalist id={`${id}-list`}>
                {f.suggestions.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            ) : null}
          </>
        );
      }
    }

    return (
      <div key={f.name} className="flex flex-col gap-2">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {f.label}
          {f.required && <span className="text-accent-strong"> *</span>}
        </label>
        {control}
        {f.hint && !invalid && <p className="text-xs text-muted-foreground">{f.hint}</p>}
        {invalid && (
          <p role="alert" className="text-xs font-medium text-error">
            {err[f.name]}
          </p>
        )}
      </div>
    );
  }

  const main = fields.filter((f) => !f.side);
  const side = fields.filter((f) => f.side);

  return (
    <form action={formAction} onSubmit={onSubmit} onChange={() => setDirty(true)} className="flex flex-col gap-6" noValidate>
      {state.error && (
        <p role="alert" className="flex items-center gap-2 rounded-xl bg-error/12 px-4 py-3 text-sm text-error">
          <AlertCircle className="size-4 shrink-0" aria-hidden />
          {state.error}
        </p>
      )}
      {!state.error && Object.keys(err).length > 0 && (
        <p role="alert" className="flex items-center gap-2 rounded-xl bg-error/12 px-4 py-3 text-sm text-error">
          <AlertCircle className="size-4 shrink-0" aria-hidden />
          Please fix the highlighted fields.
        </p>
      )}

      <div className={cn("grid gap-6", side.length > 0 && "lg:grid-cols-[1fr_20rem]")}>
        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">{main.map(render)}</div>
        {side.length > 0 && (
          <aside className="flex h-fit flex-col gap-6 rounded-2xl border border-border bg-surface p-6 lg:sticky lg:top-24">
            {side.map(render)}
          </aside>
        )}
      </div>

      <div className="sticky bottom-0 z-10 -mx-6 flex flex-wrap items-center gap-3 border-t border-border bg-muted/90 px-6 py-4 backdrop-blur lg:-mx-10 lg:px-10">
        <SaveButton label={submitLabel} pending={pending} />
        <Link href={cancelHref} className={btn.ghost}>
          Back
        </Link>
        {viewHref && (
          <a href={viewHref} target="_blank" rel="noreferrer" className={btn.ghost}>
            View on site
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
        )}
        <span className="ml-auto text-sm" aria-live="polite">
          {showSaved && !hasErrors ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-success">
              <Check className="size-4" aria-hidden /> Saved
            </span>
          ) : dirty ? (
            <span className="text-muted-foreground">Unsaved changes</span>
          ) : null}
        </span>
      </div>
    </form>
  );
}
