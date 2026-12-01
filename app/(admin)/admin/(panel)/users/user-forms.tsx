"use client";

import { useActionState, useState, useTransition } from "react";
import { useFormSubmit } from "@/lib/use-form-submit";
import Link from "next/link";
import { AlertCircle, Check, Copy, KeyRound } from "lucide-react";
import { btn } from "@/components/admin/ui";
import { createAdmin, resetAdminPassword, updateAdmin, type UserFormState } from "./actions";

const input =
  "h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-sm outline-none focus-visible:border-primary aria-[invalid=true]:border-error";

function Submit({ label, pending }: { label: string; pending: boolean }) {
  return (
    <button type="submit" disabled={pending} className={btn.primary}>
      {pending ? "Saving…" : label}
    </button>
  );
}

/** Shows a generated password exactly once, with a copy button. */
function OneTimePassword({ email, password }: { email: string; password: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div role="status" className="rounded-2xl border border-gold-300 bg-gold-100/60 p-5">
      <p className="flex items-center gap-2 font-medium text-foreground">
        <KeyRound className="size-4 text-gold-700" aria-hidden />
        Temporary password — copy it now
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        It won&rsquo;t be shown again. Send it to {email} privately; they can change it under <em>My account</em> after signing in at <code>/admin/login</code>.
      </p>
      <div className="mt-4 flex gap-2">
        <code className="flex-1 select-all break-all rounded-lg bg-surface px-3 py-2.5 font-mono text-sm">{password}</code>
        <button
          type="button"
          className={btn.secondary}
          onClick={() => {
            navigator.clipboard.writeText(password);
            setCopied(true);
          }}
        >
          {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

function Err({ msg }: { msg?: string }) {
  return msg ? <p role="alert" className="text-xs font-medium text-error">{msg}</p> : null;
}

export function NewAdminForm() {
  const [state, action, submitting] = useActionState<UserFormState, FormData>(createAdmin, {});
  const onSubmit = useFormSubmit(action);
  const [email, setEmail] = useState("");
  const e = state.fieldErrors ?? {};

  if (state.tempPassword) {
    return (
      <div className="flex flex-col gap-5">
        <OneTimePassword email={email} password={state.tempPassword} />
        <div className="flex gap-2">
          <Link href="/admin/users" className={btn.primary}>Done</Link>
          {state.createdId && <Link href={`/admin/users/${state.createdId}`} className={btn.ghost}>View account</Link>}
        </div>
      </div>
    );
  }

  return (
    <form action={action} onSubmit={onSubmit} className="flex flex-col gap-5">
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Full name</span>
        <input name="name" className={input} aria-invalid={Boolean(e.name)} />
        <Err msg={e.name} />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Email</span>
        <input name="email" type="email" value={email} onChange={(ev) => setEmail(ev.target.value)} className={input} aria-invalid={Boolean(e.email)} />
        <Err msg={e.email} />
      </label>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-medium">Access</legend>
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
          <input type="radio" name="role" value="EDITOR" defaultChecked className="mt-1 accent-[var(--primary)]" />
          <span>
            <span className="block text-sm font-medium">Editor</span>
            <span className="block text-xs text-muted-foreground">Manages content, inbox and settings. Can&rsquo;t manage admin accounts.</span>
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
          <input type="radio" name="role" value="OWNER" className="mt-1 accent-[var(--primary)]" />
          <span>
            <span className="block text-sm font-medium">Owner</span>
            <span className="block text-xs text-muted-foreground">Everything, including adding and removing admins.</span>
          </span>
        </label>
      </fieldset>
      <div>
        <Submit pending={submitting} label="Create account" />
      </div>
    </form>
  );
}

export function EditAdminForm({
  id,
  name,
  email,
  role,
  isActive,
  isSelf,
}: {
  id: string;
  name: string;
  email: string;
  role: "OWNER" | "EDITOR";
  isActive: boolean;
  isSelf: boolean;
}) {
  const [state, action, submitting] = useActionState<UserFormState, FormData>(updateAdmin.bind(null, id), {});
  const onSubmit = useFormSubmit(action);
  const [reset, setReset] = useState<UserFormState>({});
  const [pending, start] = useTransition();
  const e = state.fieldErrors ?? {};

  return (
    <div className="flex flex-col gap-8">
      <form action={action} onSubmit={onSubmit} className="flex flex-col gap-5">
        {state.error && (
          <p role="alert" className="flex items-center gap-2 rounded-xl bg-error/10 px-4 py-3 text-sm text-error">
            <AlertCircle className="size-4 shrink-0" aria-hidden />
            {state.error}
          </p>
        )}
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium">Full name</span>
          <input name="name" defaultValue={name} className={input} aria-invalid={Boolean(e.name)} />
          <Err msg={e.name} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium">Access</span>
          <select name="role" defaultValue={role} className={input} disabled={isSelf}>
            <option value="EDITOR">Editor — content, inbox, settings</option>
            <option value="OWNER">Owner — everything, including admins</option>
          </select>
          {isSelf && <input type="hidden" name="role" value={role} />}
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" name="isActive" defaultChecked={isActive} disabled={isSelf} className="mt-0.5 size-4 accent-[var(--primary)]" />
          {isSelf && <input type="hidden" name="isActive" value="on" />}
          <span>
            <span className="block text-sm font-medium">Active</span>
            <span className="block text-xs text-muted-foreground">Unticking signs them out everywhere and blocks sign-in.</span>
          </span>
        </label>
        <div className="flex items-center gap-3">
          <Submit pending={submitting} label="Save changes" />
          {state.saved && (
            <span role="status" className="inline-flex items-center gap-1 text-sm text-success">
              <Check className="size-4" aria-hidden /> Saved
            </span>
          )}
        </div>
      </form>

      {!isSelf && (
        <div className="flex flex-col gap-4 border-t border-border pt-6">
          <div>
            <h3 className="font-medium text-foreground">Reset password</h3>
            <p className="text-sm text-muted-foreground">Generates a new temporary password and signs them out of every device.</p>
          </div>
          {reset.tempPassword ? (
            <OneTimePassword email={email} password={reset.tempPassword} />
          ) : (
            <button type="button" className={`${btn.secondary} self-start`} disabled={pending} onClick={() => start(async () => setReset(await resetAdminPassword(id)))}>
              <KeyRound className="size-4" aria-hidden />
              {pending ? "Resetting…" : "Reset password"}
            </button>
          )}
          {reset.error && <Err msg={reset.error} />}
        </div>
      )}
    </div>
  );
}
