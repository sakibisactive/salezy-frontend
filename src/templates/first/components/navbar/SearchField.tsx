"use client";

import { Icon } from "@/templates/first/components/ui/Icon";
import { SEARCH_PLACEHOLDER } from "@/templates/first/lib/constants";
import { useSearchStore } from "@/templates/first/store";

export interface SearchFieldProps {
  className?: string;
}

export function SearchField({ className }: SearchFieldProps) {
  const query = useSearchStore((state) => state.query);
  const setQuery = useSearchStore((state) => state.setQuery);

  return (
    <form
      role="search"
      onSubmit={(event) => event.preventDefault()}
      className={`flex h-14 items-center gap-2 rounded-lg bg-surface-muted p-4 ${className ?? ""}`}
    >
      <Icon
        src="/first/images/icons/search.svg"
        width={17.5}
        height={17.5}
        className="size-6"
      />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={SEARCH_PLACEHOLDER}
        aria-label={SEARCH_PLACEHOLDER}
        className="w-full min-w-0 bg-transparent text-sm text-ink-70 outline-none placeholder:text-ink-70/50"
      />
    </form>
  );
}
