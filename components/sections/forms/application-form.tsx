"use client";

import { useActionState } from "react";
import { useFormSubmit } from "@/lib/use-form-submit";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { submitApplication, type PublicFormState } from "@/lib/forms/actions";
import { PROGRAMMES } from "@/lib/forms/programmes";
import { FormGuards } from "./form-guards";
import { Button } from "@/components/ui/button";

const inputClass =
  "w-full rounded-xl border border-input bg-surface px-4 py-3 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/40 aria-[invalid=true]:border-error";

function Submit({ pending }: { pending: boolean }) {
  return (
    <Button type="submit" variant="accent" size="lg" withArrow={!pending} disabled={pending} className="w-full sm:w-auto">
      {pending ? "Sending application…" : "Submit application"}
    </Button>
  );
}

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <span className="text-sm font-medium text-foreground">
      {children}
      {required && <span className="text-accent-strong"> *</span>}
    </span>
  );
}

function ErrorText({ msg }: { msg?: string }) {
  return msg ? <span role="alert" className="text-xs font-medium text-error">{msg}</span> : null;
}

/**
 * Online application. `?programme=` preselects the stage, so CTAs like the
 * Coding Academy page can link straight to their programme.
 */
export function ApplicationForm() {
  const [state, action, pending] = useActionState<PublicFormState, FormData>(submitApplication, {});
  const onSubmit = useFormSubmit(action);
  const err = state.fieldErrors ?? {};
  const requested = useSearchParams().get("programme") ?? "";
  const preset = PROGRAMMES.find((p) => p.toLowerCase().startsWith(requested.toLowerCase())) ?? "";

  if (state.ok) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CheckCircle2 className="size-9 text-success" aria-hidden />
        <p className="font-display text-2xl font-bold text-foreground">Application received</p>
        <p className="text-pretty text-muted-foreground">
          Thank you. Our admissions team will review it and contact you by email
          or phone — usually within two working days — about next steps, including
          a campus visit and assessment.
        </p>
      </div>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="relative flex flex-col gap-6">
      <FormGuards />
      {state.error && (
        <p role="alert" className="flex items-start gap-2 rounded-xl bg-error/10 px-4 py-3 text-sm text-error">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {state.error}
        </p>
      )}
      {Object.keys(err).length > 0 && (
        <p role="alert" className="rounded-xl bg-error/10 px-4 py-3 text-sm text-error">
          Please check the highlighted fields.
        </p>
      )}

      <fieldset className="flex flex-col gap-4">
        <legend className="overline mb-4 text-accent-strong">The student</legend>
        <label className="flex flex-col gap-1.5">
          <Label required>Full name</Label>
          <input name="studentName" required aria-invalid={Boolean(err.studentName)} className={inputClass} />
          <ErrorText msg={err.studentName} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <Label>Date of birth</Label>
            <input type="date" name="dateOfBirth" aria-invalid={Boolean(err.dateOfBirth)} className={inputClass} />
            <ErrorText msg={err.dateOfBirth} />
          </label>
          <label className="flex flex-col gap-1.5">
            <Label required>Applying for</Label>
            <select name="yearGroup" required defaultValue={preset} aria-invalid={Boolean(err.yearGroup)} className={inputClass}>
              <option value="" disabled>
                Choose a stage…
              </option>
              {PROGRAMMES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
            <ErrorText msg={err.yearGroup} />
          </label>
        </div>
        <label className="flex flex-col gap-1.5">
          <Label>Current school</Label>
          <input name="currentSchool" className={inputClass} placeholder="Optional" />
        </label>
      </fieldset>

      <fieldset className="flex flex-col gap-4 border-t border-border pt-6">
        <legend className="overline mb-4 text-accent-strong">Parent or guardian</legend>
        <label className="flex flex-col gap-1.5">
          <Label required>Full name</Label>
          <input name="parentName" required autoComplete="name" aria-invalid={Boolean(err.parentName)} className={inputClass} />
          <ErrorText msg={err.parentName} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <Label required>Email</Label>
            <input type="email" name="parentEmail" required autoComplete="email" aria-invalid={Boolean(err.parentEmail)} className={inputClass} />
            <ErrorText msg={err.parentEmail} />
          </label>
          <label className="flex flex-col gap-1.5">
            <Label required>Phone</Label>
            <input type="tel" name="parentPhone" required autoComplete="tel" aria-invalid={Boolean(err.parentPhone)} className={inputClass} />
            <ErrorText msg={err.parentPhone} />
          </label>
        </div>
        <label className="flex flex-col gap-1.5">
          <Label>Anything we should know?</Label>
          <textarea name="notes" rows={4} className={inputClass} placeholder="Interests, support needs, preferred start date, questions…" />
        </label>
      </fieldset>

      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input type="checkbox" name="consent" className="mt-1 size-4 accent-[var(--primary)]" aria-invalid={Boolean(err.consent)} />
        <span>
          I agree that New Generation Academy may contact me about this application.
          <ErrorText msg={err.consent} />
        </span>
      </label>

      <Submit pending={pending} />
    </form>
  );
}
