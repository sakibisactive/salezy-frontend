"use client";

import { useUiStore } from "@/templates/first/store";

export interface MobileMenuButtonProps {
  className?: string;
}

export function MobileMenuButton({ className }: MobileMenuButtonProps) {
  const isOpen = useUiStore((state) => state.isMobileMenuOpen);
  const toggle = useUiStore((state) => state.toggleMobileMenu);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={isOpen}
      aria-controls="mobile-navigation"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      className={`inline-flex size-8 flex-col items-center justify-center gap-[5px] ${className ?? ""}`}
    >
      <span
        className={`block h-0.5 w-5 rounded-full bg-ink-80 transition-transform ${
          isOpen ? "translate-y-[7px] rotate-45" : ""
        }`}
      />
      <span
        className={`block h-0.5 w-5 rounded-full bg-ink-80 transition-opacity ${
          isOpen ? "opacity-0" : ""
        }`}
      />
      <span
        className={`block h-0.5 w-5 rounded-full bg-ink-80 transition-transform ${
          isOpen ? "-translate-y-[7px] -rotate-45" : ""
        }`}
      />
    </button>
  );
}
