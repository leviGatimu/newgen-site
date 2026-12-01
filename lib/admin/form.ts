import { z } from "zod";

/** State returned by every admin form action. */
export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  /** Set after a successful in-place save (edit forms). */
  saved?: number;
};

export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[String(issue.path[0] ?? "form")] ??= issue.message;
  return out;
}

const blankToUndefined = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? undefined : v;

/** Optional trimmed string; empty input becomes `null` for the database. */
export const optionalText = (max = 500) =>
  z.preprocess(blankToUndefined, z.string().trim().max(max).optional()).transform((v) => v ?? null);

export const requiredText = (label: string, max = 200) =>
  z.string({ message: `${label} is required.` }).trim().min(1, `${label} is required.`).max(max);

/** Checkbox: present ("on") when ticked, absent when not. */
export const checkbox = z.preprocess((v) => v === "on" || v === "true" || v === true, z.boolean());

export const intField = (fallback = 0) =>
  z.preprocess((v) => (v === "" || v == null ? fallback : Number(v)), z.number().int().min(-100000).max(100000));

export const slugField = z
  .string()
  .trim()
  .min(1, "Slug is required.")
  .max(200)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only.");

/** A site path ("/admissions/visit") or a full https URL. */
export const linkField = z
  .preprocess(
    blankToUndefined,
    z
      .string()
      .trim()
      .max(500)
      .refine((v) => v.startsWith("/") || /^https?:\/\//.test(v), "Use a site path like /admissions/visit or a full https:// link.")
      .optional(),
  )
  .transform((v) => v ?? null);

/**
 * Image reference: an uploaded /media/… path or a bundled /images/… path.
 * External URLs are refused on purpose — next/image throws for hosts not
 * listed in next.config, which would take the public page down.
 */
export const imageField = z
  .preprocess(
    blankToUndefined,
    z
      .string()
      .trim()
      .max(500)
      .refine((v) => /^\/(media|images|brand)\//.test(v), "Upload the image or pick it from the library — outside image links aren't supported.")
      .optional(),
  )
  .transform((v) => v ?? null);

/**
 * <input type="datetime-local"> gives "2026-07-12T09:00" with no zone. The
 * school runs on Kigali time (UTC+2, no DST), so interpret it there.
 */
export const kigaliDateTime = (label: string) =>
  z
    .string({ message: `${label}: pick a date and time.` })
    .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, `${label}: pick a date and time.`)
    .transform((v) => new Date(`${v}:00+02:00`));

/** Optional variant: blank input becomes `null`. */
export const optionalKigaliDateTime = (label: string) =>
  z.preprocess(blankToUndefined, kigaliDateTime(label).optional()).transform((v) => v ?? null);

/** Date → "YYYY-MM-DDTHH:mm" in Kigali time, for datetime-local inputs. */
export function toKigaliInput(d: Date | null | undefined): string {
  if (!d) return "";
  const k = new Date(d.getTime() + 2 * 3600 * 1000);
  return k.toISOString().slice(0, 16);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 120);
}
