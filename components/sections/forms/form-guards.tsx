"use client";

import { useEffect, useRef } from "react";

/**
 * Hidden anti-spam inputs for public forms (see lib/forms/actions.ts):
 * a honeypot humans never see, and the time the form became interactive.
 * The timestamp is written to the DOM after mount, so server and client
 * markup match and no re-render is needed.
 */
export function FormGuards() {
  const startedAt = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  return (
    <>
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
    </>
  );
}
