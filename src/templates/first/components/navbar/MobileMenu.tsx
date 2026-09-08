"use client";

import { NavLinks } from "@/templates/first/components/navbar/NavLinks";
import { useUiStore } from "@/templates/first/store";
import type { NavLink } from '@/templates/first/types';

export interface MobileMenuProps {
  links: NavLink[];
}

export function MobileMenu({ links }: MobileMenuProps) {
  const isOpen = useUiStore((state) => state.isMobileMenuOpen);

  return (
    <div
      id="mobile-navigation"
      hidden={!isOpen}
      className="border-t border-surface-200 px-4 py-4 sm:px-6 lg:px-10 xl:hidden"
    >
      <NavLinks links={links} orientation="vertical" />
    </div>
  );
}
