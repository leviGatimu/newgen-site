"use client";

import { useActionState } from "react";
import { useFormSubmit } from "@/lib/use-form-submit";
import { AlertCircle } from "lucide-react";
import { login, type LoginState } from "@/lib/auth/actions";

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-2 h-11 w-full rounded-full bg-accent text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-strong disabled:opacity-60"
    >
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, {});
  const onSubmit = useFormSubmit(formAction);

  return (
    <form action={formAction} onSubmit={onSubmit} className="flex flex-col gap-5">
      {next && <input type="hidden" name="next" value={next} />}

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-white/80">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          autoFocus
          className="h-11 rounded-lg border border-white/15 bg-navy-950/60 px-4 text-sm text-white outline-none placeholder:text-white/30 focus-visible:border-gold-400"
          placeholder="you@nga.ac.rw"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-medium text-white/80">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="h-11 rounded-lg border border-white/15 bg-navy-950/60 px-4 text-sm text-white outline-none focus-visible:border-gold-400"
        />
      </div>

      {state.error && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-lg bg-error/15 px-3 py-2.5 text-sm text-white"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden />
          {state.error}
        </p>
      )}

      <SubmitButton pending={pending} />
    </form>
  );
}
