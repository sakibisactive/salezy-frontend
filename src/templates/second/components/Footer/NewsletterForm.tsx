"use client";

import { useState } from "react";
import { subscribeToNewsletter } from "@/templates/second/lib/api/footer";
import { SendIcon } from "./icons";

interface NewsletterFormProps {
  placeholder: string;
  successMessage?: string;
  errorMessage?: string;
}

export default function NewsletterForm({
  placeholder,
  successMessage = "Thanks — you are subscribed.",
  errorMessage = "We could not subscribe you. Please try again.",
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;

    setStatus("pending");
    const result = await subscribeToNewsletter(email.trim());
    setStatus(result.success ? "success" : "error");
    if (result.success) setEmail("");
  };

  return (
    <div className="flex w-full flex-col gap-2 lg:w-[344px]">
      <form
        onSubmit={handleSubmit}
        className="flex h-[47px] w-full items-center justify-between gap-3 rounded-[9px] bg-surface-inverse px-[18px] focus-within:ring-2 focus-within:ring-brand"
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          suppressHydrationWarning
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={placeholder}
          className="h-full w-full bg-transparent text-sm text-white placeholder:text-[#676665] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "pending"}
          aria-label="Subscribe"
          className="cursor-pointer text-[#AE9B84] transition-colors hover:text-white disabled:opacity-50"
        >
          <SendIcon className="h-4 w-4" />
        </button>
      </form>

      {/* Inline feedback keeps the flow on-page instead of an alert() dialog. */}
      <p aria-live="polite" className="min-h-4 text-xs">
        {status === "success" && <span className="text-emerald-400">{successMessage}</span>}
        {status === "error" && <span className="text-red-400">{errorMessage}</span>}
      </p>
    </div>
  );
}
