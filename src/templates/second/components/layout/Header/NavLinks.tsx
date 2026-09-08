"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/templates/second/lib/constants";

export default function NavLinks() {
  const pathname = usePathname();

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <nav aria-label="Main Navigation" className="flex items-center gap-6 lg:gap-8">
      {NAV_LINKS.map((link) => {
        const isActive = isLinkActive(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`tap-target text-base transition-colors duration-200 ${
              isActive
                ? "font-bold text-brand"
                : "font-medium text-ink hover:text-brand"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
