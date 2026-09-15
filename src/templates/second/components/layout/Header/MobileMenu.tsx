"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useUiStore } from "@/store/useUiStore";
import { MenuIcon, CloseIcon, HeartIcon, UserIcon } from "./icons";
import type { NavLink } from "@/templates/second/types/nav";
import { routes } from "@/config/routes";

interface MobileMenuProps {
  links: NavLink[];
  accountHref?: string;
  wishlistHref?: string;
  title?: string;
}

export default function MobileMenu({
  links,
  accountHref = routes.account,
  wishlistHref = routes.accountTab("wishlist"),
  title = "MENU",
}: MobileMenuProps) {
  const isOpen = useUiStore((state) => state.isMobileMenuOpen);
  const setIsOpen = useUiStore((state) => state.setMobileMenuOpen);
  const pathname = usePathname();
  const wishlistCount = useWishlistStore((state) => state.ids.length);

  const isLinkActive = (href: string) =>
    href === routes.home ? pathname === routes.home : pathname.startsWith(href);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open mobile menu"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand border border-brand/20 transition-all hover:bg-brand hover:text-white cursor-pointer"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setIsOpen(false)}
          />

          <div className="relative ml-auto flex h-full w-[280px] flex-col bg-surface p-6 shadow-xl">
            <div className="flex items-center justify-between pb-6 border-b border-border/40">
              <span className="font-logo text-lg text-ink font-bold">{title}</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="text-muted hover:text-ink transition-colors cursor-pointer"
              >
                <CloseIcon className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-4 py-6">
              {links.map((link) => {
                const isActive = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-base transition-colors ${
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

            <div className="mt-auto flex flex-col gap-4 border-t border-border/40 pt-6">
              <div className="flex items-center justify-between text-sm font-medium text-ink">
                <Link
                  href={wishlistHref}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 transition-colors hover:text-brand"
                >
                  <HeartIcon className="h-5 w-5 text-brand" /> Wishlist
                </Link>
                <span className="rounded-full bg-brand px-2 py-0.5 text-xs text-white font-bold">
                  {wishlistCount}
                </span>
              </div>
              <Link
                href={accountHref}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2 text-sm transition-colors ${
                  pathname.startsWith(accountHref)
                    ? "font-bold text-brand"
                    : "font-medium text-ink hover:text-brand"
                }`}
              >
                <UserIcon className="h-5 w-5 text-brand" /> My Account
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
