"use client";

import { useActionState } from "react";
import { useFormSubmit } from "@/lib/use-form-submit";
import { Check } from "lucide-react";
import type { FormState } from "@/lib/admin/form";
import { btn } from "./ui";

function Save({ pending }: { pending: boolean }) {
  return (
    <button type="submit" disabled={pending} className={btn.secondary}>
      {pending ? "Saving…" : "Save note"}
    </button>
  );
}

/** Private staff note on an inbox item. */
export function NoteForm({
  action,
  defaultValue,
  placeholder = "Private note for the team — never shown to the sender.",
}: {
  action: (s: FormState, fd: FormData) => Promise<FormState>;
  defaultValue: string;
  placeholder?: string;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(action, {});
  const onSubmit = useFormSubmit(formAction);
  return (
    <form action={formAction} onSubmit={onSubmit} className="flex flex-col gap-3">
      <textarea
        name="note"
        rows={4}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-surface p-3 text-sm outline-none focus-visible:border-primary"
      />
      <div className="flex items-center gap-3">
        <Save pending={pending} />
        {state.saved && (
          <span className="inline-flex items-center gap-1 text-sm text-success" role="status">
            <Check className="size-4" aria-hidden /> Saved
          </span>
        )}
      </div>
    </form>
  );
}
