"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Trash2 } from "lucide-react";
import { btn } from "./ui";

function Confirm() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={btn.danger}>
      {pending ? "Deleting…" : "Yes, delete"}
    </button>
  );
}

/**
 * Two-step delete. `action` is a server action with the id already bound on
 * the server, so the client can't retarget it.
 */
export function DeleteButton({
  action,
  what,
  label = "Delete",
}: {
  action: () => Promise<void>;
  what: string;
  label?: string;
}) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm text-muted-foreground transition-colors hover:border-error hover:text-error"
      >
        <Trash2 className="size-4" aria-hidden />
        {label}
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-error/30 bg-error/5 px-4 py-3">
      <p className="text-sm text-foreground">
        Delete <strong>{what}</strong>? This can&rsquo;t be undone.
      </p>
      <button type="button" onClick={() => setConfirming(false)} className={btn.ghost}>
        Cancel
      </button>
      <form action={action}>
        <Confirm />
      </form>
    </div>
  );
}
