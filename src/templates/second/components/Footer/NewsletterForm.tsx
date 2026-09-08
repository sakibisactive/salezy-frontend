"use client";

import { useState } from "react";
import { SendIcon } from "./icons";

interface NewsletterFormProps {
  placeholder: string;
}

export default function NewsletterForm({ placeholder }: NewsletterFormProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you for subscribing with ${email}!`);
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex h-[47px] w-full items-center justify-between gap-3 rounded-[9px] bg-[#1A1A1A] px-[18px] focus-within:ring-2 focus-within:ring-brand lg:w-[344px]">
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        required
        suppressHydrationWarning
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        className="h-full w-full bg-transparent text-sm text-white placeholder:text-[#676665] focus:outline-none"
      />
      <button type="submit" aria-label="Subscribe" className="text-[#AE9B84] hover:text-white">
        <SendIcon className="h-4 w-4" />
      </button>
    </form>
  );
}
