"use client";

import { useEffect, useState } from "react";
import type { PrivacyTOCItem } from "@/templates/second/types/privacy";

interface PrivacySidebarProps {
  items: PrivacyTOCItem[];
}

export default function PrivacySidebar({ items }: PrivacySidebarProps) {
  const [activeId, setActiveId] = useState<string>(
    items[0]?.id || "information-we-collect"
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;

      for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i];
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveId(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [items]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveId(id);
    }
  };

  return (
    <aside className="w-full lg:w-[360px] xl:w-[383px] shrink-0 sticky top-24 self-start">
      <div className="rounded-xl border border-border bg-surface p-6 shadow-xs">
        <h2 className="text-lg sm:text-xl font-bold text-ink tracking-tight border-b border-border/40 pb-4 mb-4">
          On this page
        </h2>

        <nav aria-label="Table of contents">
          <ul className="flex flex-col gap-1">
            {items.map((item, index) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className={`group flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-brand-soft text-brand-strong font-semibold shadow-2xs"
                        : "text-ink hover:bg-surface-alt hover:text-brand"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`inline-block h-1.5 w-1.5 rounded-full transition-colors ${
                          isActive
                            ? "bg-brand scale-125"
                            : "bg-muted/40 group-hover:bg-brand"
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    <span
                      className={`text-xs ${
                        isActive
                          ? "text-brand-strong font-bold"
                          : "text-muted opacity-60 group-hover:opacity-100"
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Data Protection Officer Callout */}
        <div className="mt-6 pt-5 border-t border-border/40 bg-surface-alt/60 -mx-6 -mb-6 p-6 rounded-b-xl">
          <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">
            Data Protection
          </p>
          <p className="text-xs text-body mb-3">
            Want to exercise your data rights or request personal data deletion?
          </p>
          <a
            href="mailto:privacy@salezy.com"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:text-brand-strong transition-colors"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            privacy@salezy.com
          </a>
        </div>
      </div>
    </aside>
  );
}
