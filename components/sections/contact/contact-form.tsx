"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Clock, Inbox, Phone } from "lucide-react";
import { useFormSubmit } from "@/lib/use-form-submit";
import { submitContact, type PublicFormState } from "@/lib/forms/actions";
import { FormGuards } from "@/components/sections/forms/form-guards";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-xl border border-input bg-surface px-4 py-3 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground/80 focus:border-primary focus:ring-2 focus:ring-ring/40 aria-[invalid=true]:border-error";

const MESSAGE_MAX = 5000;

type Topic = {
  /** Stored as the message subject — what staff see in the admin inbox. */
  value: string;
  label: string;
  placeholder: string;
  hint?: { text: string; href: string; cta: string };
};

function topicsFor(applicationsOpen: boolean): Topic[] {
  return [
    {
      value: "Admissions enquiry",
      label: "Admissions",
      placeholder: "Tell us about your child: their age, current school and the year group you're interested in.",
      hint: applicationsOpen
        ? { text: "Ready to apply? The online application takes about ten minutes.", href: "/admissions/apply#apply-online", cta: "Apply online" }
        : { text: "Entry requirements for each stage are set out in full.", href: "/admissions/requirements", cta: "See requirements" },
    },
    {
      value: "Book a campus visit",
      label: "Campus visit",
      placeholder: "Which days and times suit you, and how many of you will come?",
      hint: { text: "See what a visit includes before you book.", href: "/admissions/visit", cta: "Visit details" },
    },
    {
      value: "Coding Academy",
      label: "Coding Academy",
      placeholder: "Ask about entry requirements, the Software Programming & Embedded Systems programme, or the next intake.",
      hint: { text: "Entry, curriculum and the lab, all on one page.", href: "/codingacademy", cta: "About the academy" },
    },
    {
      value: "Current parent",
      label: "Current parent",
      placeholder: "Include your child's name and class so we can pass this to the right person.",
    },
    {
      value: "Careers",
      label: "Careers",
      placeholder: "Which role interests you? Tell us a little about your experience.",
      hint: { text: "Current vacancies and how to apply.", href: "/about/careers", cta: "Open roles" },
    },
    { value: "General question", label: "Something else", placeholder: "How can we help?" },
  ];
}

type Props = { email: string; phone: string; applicationsOpen: boolean };

/** Remounting the form (new key) is how "send another" resets the action state. */
export function ContactForm(props: Props) {
  const [round, setRound] = useState(0);
  return <ContactFormInner key={round} {...props} onReset={() => setRound((r) => r + 1)} />;
}

function ContactFormInner({ email, phone, applicationsOpen, onReset }: Props & { onReset: () => void }) {
  const [state, action, pending] = useActionState<PublicFormState, FormData>(submitContact, {});
  const [firstName, setFirstName] = useState("");
  const onSubmit = useFormSubmit((fd) => {
    setFirstName(String(fd.get("firstName") ?? "").trim());
    action(fd);
  });
  const formRef = useRef<HTMLFormElement>(null);
  const topics = topicsFor(applicationsOpen);
  const [topicValue, setTopicValue] = useState(topics[0].value);
  const [length, setLength] = useState(0);
  const topic = topics.find((t) => t.value === topicValue) ?? topics[0];
  const err = state.fieldErrors ?? {};

  // Move keyboard and screen-reader focus to the first problem after a failed submit.
  useEffect(() => {
    if (!state.fieldErrors && !state.error) return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]')?.focus();
  }, [state]);

  if (state.ok) {
    return <SentState name={firstName} email={email} phone={phone} onReset={onReset} />;
  }

  return (
    <form ref={formRef} action={action} onSubmit={onSubmit} className="relative flex flex-col gap-6" noValidate>
      <FormGuards />
      {state.error && (
        <p role="alert" tabIndex={-1} className="flex items-start gap-2 rounded-xl bg-error/10 px-4 py-3 text-sm text-error outline-none">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {state.error}
        </p>
      )}

      <fieldset>
        <legend className="text-sm font-medium text-foreground">What&rsquo;s this about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((t) => (
            <label
              key={t.value}
              className={cn(
                "cursor-pointer select-none rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-card",
                t.value === topicValue
                  ? "border-navy-900 bg-navy-900 text-white"
                  : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground",
              )}
            >
              <input
                type="radio"
                name="subject"
                value={t.value}
                checked={t.value === topicValue}
                onChange={() => setTopicValue(t.value)}
                className="sr-only"
              />
              {t.label}
            </label>
          ))}
        </div>
        {topic.hint && (
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-gold-400/40 bg-gold-400/10 px-4 py-3 text-sm text-foreground">
            <span>{topic.hint.text}</span>
            <Link href={topic.hint.href} className="inline-flex items-center gap-1 font-semibold text-navy-900 underline-offset-4 hover:underline dark:text-gold-400">
              {topic.hint.cta}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </p>
        )}
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" name="firstName" required error={err.firstName} autoComplete="given-name" />
        <Field label="Last name" name="lastName" required error={err.lastName} autoComplete="family-name" />
        <Field label="Email" name="email" type="email" required error={err.email} autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" error={err.phone} autoComplete="tel" optional />
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="flex items-baseline justify-between gap-3 text-sm font-medium text-foreground">
          <span>
            Message<span className="text-accent-strong"> *</span>
          </span>
          <span className={cn("text-xs font-normal tabular-nums", length > MESSAGE_MAX ? "text-error" : "text-muted-foreground")}>
            {length.toLocaleString()} / {MESSAGE_MAX.toLocaleString()}
          </span>
        </span>
        <textarea
          name="message"
          rows={6}
          required
          maxLength={MESSAGE_MAX}
          onChange={(e) => setLength(e.target.value.length)}
          aria-invalid={Boolean(err.message)}
          aria-describedby={err.message ? "message-error" : undefined}
          placeholder={topic.placeholder}
          className={cn(inputClass, "resize-y")}
        />
        {err.message && (
          <span id="message-error" role="alert" className="text-xs font-medium text-error">
            {err.message}
          </span>
        )}
      </label>

      <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          We only use your details to reply to you.
          <br className="hidden sm:block" /> Prefer email? Write to{" "}
          <a href={`mailto:${email}`} className="link-underline text-foreground">
            {email}
          </a>
        </p>
        <Button type="submit" variant="accent" size="lg" withArrow={!pending} disabled={pending} className="shrink-0">
          {pending ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}

function SentState({ name, email, phone, onReset }: { name: string; email: string; phone: string; onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const steps = [
    { icon: Inbox, title: "It's with our team", body: "Your message is in our inbox and will be read by a member of staff." },
    { icon: Clock, title: "Reply within two working days", body: `We'll answer by email. If you don't see it, check your spam folder or write to ${email}.` },
    { icon: Phone, title: "Something urgent?", body: `Call us on ${phone} during school hours.` },
  ];
  return (
    <div ref={ref} tabIndex={-1} role="status" className="outline-none">
      <span className="grid size-14 place-items-center rounded-2xl bg-success/12 text-success">
        <CheckCircle2 className="size-7" aria-hidden />
      </span>
      <h3 className="mt-6 font-display text-2xl font-bold text-foreground">
        Thank you{name ? `, ${name}` : ""}. Your message is on its way.
      </h3>
      <ol className="mt-8 flex flex-col gap-5">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-navy-900 dark:text-gold-400">
              <s.icon className="size-4.5" aria-hidden />
            </span>
            <div>
              <p className="font-semibold text-foreground">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <Button type="button" variant="outline" onClick={onReset} className="mt-9">
        Send another message
      </Button>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  optional,
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  autoComplete?: string;
}) {
  const errorId = `${name}-error`;
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-accent-strong"> *</span>}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={inputClass}
      />
      {error && (
        <span id={errorId} role="alert" className="text-xs font-medium text-error">
          {error}
        </span>
      )}
    </label>
  );
}
