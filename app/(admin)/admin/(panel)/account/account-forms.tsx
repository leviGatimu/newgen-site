"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormSubmit } from "@/lib/use-form-submit";
import { Check } from "lucide-react";
import type { FormState } from "@/lib/admin/form";
import { btn } from "@/components/admin/ui";
import { changePassword, signOutOtherDevices, updateProfile } from "./actions";

const input =
  "h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-sm outline-none focus-visible:border-primary aria-[invalid=true]:border-error";

function Submit({ label, pending, variant = "primary" }: { label: string; pending: boolean; variant?: keyof typeof btn }) {
  return (
    <button type="submit" disabled={pending} className={btn[variant]}>
      {pending ? "Working…" : label}
    </button>
  );
}

function Saved({ state, text = "Saved" }: { state: FormState; text?: string }) {
  return state.saved ? (
    <span role="status" className="inline-flex items-center gap-1 text-sm text-success">
      <Check className="size-4" aria-hidden /> {text}
    </span>
  ) : null;
}

function Err({ msg }: { msg?: string }) {
  return msg ? <p role="alert" className="text-xs font-medium text-error">{msg}</p> : null;
}

export function ProfileForm({ name }: { name: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateProfile, {});
  const onSubmit = useFormSubmit(action);
  return (
    <form action={action} onSubmit={onSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Your name</span>
        <input name="name" defaultValue={name} className={input} aria-invalid={Boolean(state.fieldErrors?.name)} />
        <Err msg={state.fieldErrors?.name} />
      </label>
      <div className="flex items-center gap-3">
        <Submit pending={pending} label="Save name" variant="secondary" />
        <Saved state={state} />
      </div>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(changePassword, {});
  const onSubmit = useFormSubmit(action);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.saved) ref.current?.reset();
  }, [state.saved]);
  const e = state.fieldErrors ?? {};
  return (
    <form ref={ref} action={action} onSubmit={onSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Current password</span>
        <input type="password" name="current" autoComplete="current-password" className={input} aria-invalid={Boolean(e.current)} />
        <Err msg={e.current} />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">New password</span>
        <input type="password" name="next" autoComplete="new-password" className={input} aria-invalid={Boolean(e.next)} />
        <span className="text-xs text-muted-foreground">At least 12 characters. A short sentence is easy to remember and hard to guess.</span>
        <Err msg={e.next} />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Confirm new password</span>
        <input type="password" name="confirm" autoComplete="new-password" className={input} aria-invalid={Boolean(e.confirm)} />
        <Err msg={e.confirm} />
      </label>
      <div className="flex items-center gap-3">
        <Submit pending={pending} label="Change password" />
        <Saved state={state} text="Password changed — other devices were signed out" />
      </div>
    </form>
  );
}

export function SignOutOthersForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(signOutOtherDevices, {});
  const onSubmit = useFormSubmit(action);
  return (
    <form action={action} onSubmit={onSubmit} className="flex flex-wrap items-center gap-3">
      <Submit pending={pending} label="Sign out other devices" variant="secondary" />
      <Saved state={state} text="Done" />
    </form>
  );
}
