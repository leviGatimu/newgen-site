"use server";

import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { z } from "zod";
import { db } from "@/lib/db";
import { PROGRAMMES } from "./programmes";

/**
 * Public form submissions: the contact form and the online application.
 *
 * These are the only writes anonymous visitors can make, so each one passes
 * three cheap abuse checks before touching the database:
 *   1. a honeypot field humans never see (bots fill every input),
 *   2. a minimum fill time (bots submit instantly),
 *   3. a per-IP rate limit, keyed on an HMAC of the IP so the address itself
 *      is never stored.
 * A tripped check returns a normal-looking success, so a bot learns nothing.
 */

export type PublicFormState = {
  ok?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
};

const MIN_FILL_MS = 3_000;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

async function clientIpHash(): Promise<string | null> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip");
  if (!ip) return null;
  const secret = process.env.AUTH_SECRET ?? "nga-dev";
  return createHmac("sha256", secret).update(ip).digest("hex").slice(0, 32);
}

/** True when the submission looks automated and should be silently dropped. */
function looksAutomated(formData: FormData): boolean {
  if (String(formData.get("website") ?? "").trim() !== "") return true;
  // The timestamp is set by client JS after hydration. If it is absent (JS
  // disabled, or submitted before hydration) skip this check rather than
  // silently dropping a real person — the other two checks still apply.
  const raw = String(formData.get("startedAt") ?? "");
  if (!raw) return false;
  const started = Number(raw);
  return !Number.isFinite(started) || Date.now() - started < MIN_FILL_MS;
}

function toFieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[String(issue.path[0] ?? "form")] ??= issue.message;
  return out;
}

const optional = (max: number) =>
  z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
    z.string().trim().max(max).optional(),
  );

// ------------------------------------------------------------- contact ----

const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name.").max(80),
  lastName: z.string().trim().min(1, "Please enter your last name.").max(80),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address."),
  phone: optional(40),
  subject: optional(120),
  message: z.string().trim().min(10, "Please write a little more (at least 10 characters).").max(5000),
});

export async function submitContact(
  _prev: PublicFormState,
  formData: FormData,
): Promise<PublicFormState> {
  if (looksAutomated(formData)) return { ok: true };

  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) };

  const ipHash = await clientIpHash();
  if (ipHash) {
    const recent = await db.contactMessage.count({
      where: { ipHash, createdAt: { gte: new Date(Date.now() - WINDOW_MS) } },
    });
    if (recent >= MAX_PER_WINDOW) {
      return { error: "You've sent several messages already — please wait a little before sending another, or email us directly." };
    }
  }

  const d = parsed.data;
  await db.contactMessage.create({
    data: {
      name: `${d.firstName} ${d.lastName}`,
      email: d.email,
      phone: d.phone ?? null,
      subject: d.subject ?? null,
      message: d.message,
      ipHash,
    },
  });
  return { ok: true };
}

// --------------------------------------------------------- application ----


const applicationSchema = z.object({
  studentName: z.string().trim().min(2, "Please enter the student's full name.").max(120),
  dateOfBirth: z.preprocess(
    (v) => (typeof v === "string" && v ? v : undefined),
    z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the date picker.")
      .refine((v) => {
        const d = new Date(v);
        const age = (Date.now() - d.getTime()) / (365.25 * 24 * 3600 * 1000);
        return age > 1 && age < 25;
      }, "Please check the date of birth.")
      .optional(),
  ),
  yearGroup: z.enum(PROGRAMMES, { message: "Please choose a stage or programme." }),
  currentSchool: optional(160),
  parentName: z.string().trim().min(2, "Please enter a parent or guardian's name.").max(120),
  parentEmail: z.string().trim().toLowerCase().email("Please enter a valid email address."),
  parentPhone: z.string().trim().min(7, "Please enter a phone number we can reach you on.").max(40),
  notes: optional(3000),
  consent: z.literal("on", { message: "Please confirm so we can contact you about this application." }),
});

export async function submitApplication(
  _prev: PublicFormState,
  formData: FormData,
): Promise<PublicFormState> {
  if (looksAutomated(formData)) return { ok: true };

  const parsed = applicationSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) };

  const ipHash = await clientIpHash();
  if (ipHash) {
    const recent = await db.application.count({
      where: { ipHash, createdAt: { gte: new Date(Date.now() - WINDOW_MS) } },
    });
    if (recent >= MAX_PER_WINDOW) {
      return { error: "Several applications have been sent from this connection recently. Please wait a little, or contact admissions directly." };
    }
  }

  // Consent is required to submit but isn't a column: submitting is the record of it.
  const { consent, dateOfBirth, ...d } = parsed.data;
  void consent;
  await db.application.create({
    data: {
      ...d,
      currentSchool: d.currentSchool ?? null,
      notes: d.notes ?? null,
      dateOfBirth: dateOfBirth ? new Date(`${dateOfBirth}T00:00:00Z`) : null,
      ipHash,
    },
  });
  return { ok: true };
}
