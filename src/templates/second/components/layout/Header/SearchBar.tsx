"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { routes } from "@/config/routes";
import { SearchIcon } from "./icons";

interface SearchBarProps {
  placeholder?: string;
  /** Where a submitted query navigates to. Defaults to the catalog search route. */
  onSearchHref?: (query: string) => string;
  className?: string;
}

export default function SearchBar({
  placeholder = "Search products",
  onSearchHref = routes.search,
  className = "",
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(onSearchHref(trimmed));
  };

  return (
    <form
      onSubmit={handleSearch}
      role="search"
      className={`flex h-11 w-full items-center gap-3 rounded-lg border border-border/40 bg-surface px-4 shadow-2xs focus-within:border-brand focus-within:ring-1 focus-within:ring-brand ${className}`.trim()}
    >
      <button
        type="submit"
        aria-label="Submit search"
        className="cursor-pointer text-placeholder transition-colors hover:text-brand"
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
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-ink placeholder:text-placeholder focus:outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Clear search"
          className="cursor-pointer text-xs text-muted hover:text-ink"
        >
          ✕
        </button>
      )}
    </form>
  );
}
