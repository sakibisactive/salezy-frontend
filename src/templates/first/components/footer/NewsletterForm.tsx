"use client";

import { useState } from "react";
import { subscribeToNewsletter } from "@/templates/first/lib/api/footerApi";
import { NEWSLETTER_ERROR, NEWSLETTER_SUCCESS } from "@/templates/first/lib/constants";

export interface NewsletterFormProps {

  placeholder: string;

  submitLabel: string;

  heading: string;
  className?: string;
}

type SubmitState = "idle" | "sending" | "sent" | "failed";

export function NewsletterForm({
  placeholder,
  submitLabel,
  heading,
  className,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");

    try {
      await subscribeToNewsletter(email);
      setState("sent");
      setEmail("");
    } catch {
      setState("failed");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full flex-col items-start ${className ?? ""}`}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setState("idle");
        }}
        placeholder={placeholder}
        aria-label={heading}
        className="w-full rounded-md border border-brand/40 bg-surface px-3 py-3.5 text-xs font-medium text-ink-80 shadow-subtle outline-none placeholder:text-ink-50 focus-visible:border-brand"
      />

      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-3 flex items-center justify-center rounded-md bg-brand px-4 py-2 text-center text-sm font-semibold text-info-light shadow-subtle transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-info-light disabled:opacity-70"
      >
        {submitLabel}
      </button>

      <p aria-live="polite" className="mt-2 text-xs text-ink-10 empty:mt-0">
        {state === "sent" && NEWSLETTER_SUCCESS}
        {state === "failed" && NEWSLETTER_ERROR}
      </p>
    </form>
  );
}
