import React from "react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: "home" | React.ReactNode;
}

export interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  currentPage?: string;
  showHomeIcon?: boolean;
  separator?: "slash" | "chevron" | React.ReactNode;
  bgVariant?: "soft" | "pale" | "surface";
  className?: string;
}

function HomeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  );
}

function ChevronRightIcon({ className = "h-3.5 w-2" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 8 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 1.5L6.5 7L1 12.5" />
    </svg>
  );
}

const BG_STYLES: Record<string, string> = {
  soft: "bg-surface-soft",
  pale: "bg-surface-pale",
  surface: "bg-surface",
};

export default function Breadcrumbs({
  items,
  currentPage,
  showHomeIcon = false,
  separator = "slash",
  bgVariant = "soft",
  className = "",
}: BreadcrumbsProps) {
  // If explicit items are provided, use them; otherwise construct from currentPage
  const breadcrumbItems: BreadcrumbItem[] =
    items && items.length > 0
      ? items
      : [
          {
            label: "Home",
            href: "/",
            icon: showHomeIcon ? "home" : undefined,
          },
          ...(currentPage ? [{ label: currentPage }] : []),
        ];

  if (breadcrumbItems.length === 0) return null;

  const renderSeparator = () => {
    if (separator === "chevron") {
      return <ChevronRightIcon className="h-3.5 w-2 text-border" />;
    }
    if (separator === "slash") {
      return <span className="text-border">/</span>;
    }
    return separator;
  };

  const bgClass = BG_STYLES[bgVariant] || BG_STYLES.soft;

  return (
    <nav
      aria-label="Breadcrumb"
      className={`w-full border-b border-border/40 ${bgClass} px-4 py-3.5 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] ${className}`}
    >
      <ol className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-subtle">
        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2 sm:gap-3">
              {index > 0 && renderSeparator()}

              {isLast ? (
                <span className="font-semibold text-ink" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href || "/"}
                  className="flex items-center gap-1.5 transition-colors hover:text-brand hover:underline"
                >
                  {item.icon === "home" ? (
                    <HomeIcon className="h-4 w-4 shrink-0" />
                  ) : (
                    item.icon
                  )}
                  <span>{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
