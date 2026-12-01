"use client";

import { startTransition, type FormEvent } from "react";

/**
 * React 19 resets a <form action={serverAction}> after every submission —
 * so a validation error wipes everything the person typed. Submitting via
 * onSubmit instead keeps their input. Keep `action={dispatch}` on the form as
 * well: without JavaScript the browser falls back to it (progressive
 * enhancement), and with JavaScript this handler takes over.
 *
 *   const [state, dispatch, pending] = useActionState(action, {});
 *   const onSubmit = useFormSubmit(dispatch);
 *   <form action={dispatch} onSubmit={onSubmit}>…
 *
 * Use the `pending` from useActionState for button states — useFormStatus
 * doesn't see submissions made this way.
 */
export function useFormSubmit(dispatch: (formData: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLElement | null;
    const fd = new FormData(e.currentTarget, submitter);
    startTransition(() => dispatch(fd));
  };
}
