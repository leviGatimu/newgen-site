"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

const inputClass =
  "w-full rounded-xl border border-input bg-surface px-4 py-3 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/40";

const subjects = ["Admissions enquiry", "Book a campus visit", "General question", "Careers", "Other"];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = `${data.get("firstName")} ${data.get("lastName")}`.trim();
    const subject = String(data.get("subject") || "Website enquiry");
    const body = [
      `Name: ${name}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "—"}`,
      "",
      String(data.get("message") || ""),
    ].join("\n");
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" name="firstName" required />
        <Field label="Last name" name="lastName" required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
      </div>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">Subject</span>
        <select name="subject" className={inputClass} defaultValue={subjects[0]}>
          {subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground">Message</span>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="How can we help?"
          className={inputClass}
        />
      </label>
      <Button type="submit" variant="accent" size="lg" withArrow className="mt-2 self-start">
        Send message
      </Button>
      {submitted && (
        <p className="text-sm text-success">
          Thanks! Your email app should open with your message ready to send.
        </p>
      )}
      <p className="text-xs text-muted-foreground">
        Prefer email? Write to us directly at{" "}
        <a href={`mailto:${siteConfig.contact.email}`} className="link-underline text-foreground">
          {siteConfig.contact.email}
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-accent-strong"> *</span>}
      </span>
      <input type={type} name={name} required={required} className={inputClass} />
    </label>
  );
}
