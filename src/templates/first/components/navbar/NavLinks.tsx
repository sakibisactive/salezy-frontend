"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLink as NavLinkItem } from '@/templates/first/types';

export interface NavLinksProps {
  links: NavLinkItem[];
  className?: string;

  orientation?: "horizontal" | "vertical";
}

export function NavLinks({
  links,
  className,
  orientation = "horizontal",
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className={`flex gap-[18px] text-base ${
        orientation === "vertical" ? "flex-col items-start" : "items-start"
      } ${className ?? ""}`}
    >
      {links.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.id}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`whitespace-nowrap transition-colors ${
              isActive
                ? "font-semibold text-brand"
                : "font-normal text-ink-80 hover:text-brand"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
