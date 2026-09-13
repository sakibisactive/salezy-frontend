"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLink } from "@/templates/second/types/nav";
import { routes } from "@/config/routes";

interface NavLinksProps {
  links: NavLink[];
  className?: string;
}

export default function NavLinks({ links, className = "" }: NavLinksProps) {
  const pathname = usePathname();

  const isLinkActive = (href: string) =>
    href === routes.home ? pathname === routes.home : pathname.startsWith(href);

  return (
    <nav aria-label="Main Navigation" className={`flex items-center gap-6 lg:gap-8 ${className}`.trim()}>
      {links.map((link) => {
        const isActive = isLinkActive(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`tap-target text-base transition-colors duration-200 ${
              isActive ? "font-bold text-brand" : "font-medium text-ink hover:text-brand"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
