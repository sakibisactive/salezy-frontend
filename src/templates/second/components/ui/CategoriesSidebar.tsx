"use client";

import Link from "next/link";

export interface CategorySidebarItem {
  id?: string;
  slug?: string;
  label: string;
  href: string;
  productCount?: number;
  icon?: string;
}

export interface CategoriesSidebarProps {
  categories?: (CategorySidebarItem | { label: string; href: string })[];
  className?: string;
  itemClassName?: string;
}

export function ChevronRightIcon({ className = "h-3.5 w-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CategoriesSidebar({
  categories = [],
  className = "",
  itemClassName = "",
}: CategoriesSidebarProps) {
  // Presentation only — the caller supplies categories from the API bridge, so
  // this component never reaches into mock data.
  if (categories.length === 0) return null;
  const items = categories;

  return (
    <nav
      aria-label="Product categories"
      className={`flex w-full shrink-0 flex-col overflow-y-auto rounded-xl border border-border/40 bg-surface p-4 shadow-[0_4px_12px_rgba(0,0,0,0.05)] max-h-[260px] [scrollbar-width:thin] lg:max-h-none lg:w-[235px] lg:h-auto lg:self-stretch ${className}`.trim()}
    >
      <div className="flex min-h-full flex-col justify-between gap-2">
        {items.map((category) => (
          <Link
            key={category.label + category.href}
            href={category.href}
            className={`group flex shrink-0 items-center justify-between py-1 text-[15px] font-medium text-ink transition-colors hover:text-brand ${itemClassName}`.trim()}
          >
            <span>{category.label}</span>
            <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#9DA4B4] transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
          </Link>
        ))}
      </div>
    </nav>
  );
}
