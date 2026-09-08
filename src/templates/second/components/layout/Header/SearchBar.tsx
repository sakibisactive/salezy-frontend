"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon } from "./icons";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/category/all?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex h-11 w-full items-center gap-3 rounded-lg border border-border/40 bg-surface px-4 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand shadow-2xs"
    >
      <button
        type="submit"
        aria-label="Submit search"
        className="text-[#8B93A7] hover:text-brand transition-colors cursor-pointer"
      >
        <SearchIcon className="h-5 w-5 shrink-0" />
      </button>
      <label htmlFor="header-search" className="sr-only">
        Search products
      </label>
      <input
        id="header-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="What are you looking for?"
        className="w-full bg-transparent text-sm text-ink placeholder:text-[#8B93A7] focus:outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          className="text-xs text-muted hover:text-ink cursor-pointer"
        >
          ✕
        </button>
      )}
    </form>
  );
}
