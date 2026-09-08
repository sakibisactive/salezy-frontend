"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/templates/second/store/useCartStore";
import { useWishlistStore } from "@/templates/second/store/useWishlistStore";
import IconButton from "./IconButton";
import { SearchIcon, UserIcon, HeartIcon, BagIcon, CloseIcon } from "./icons";
import { AVAILABLE_CATEGORIES } from "@/templates/second/lib/mock/categories";

export default function HeaderActions() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const cartCount = useCartStore((state) => state.count);
  const wishlistCount = useWishlistStore((state) => state.ids.length);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearchOpen(false);
    router.push(`/category/all?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  const quickCategories = AVAILABLE_CATEGORIES.map((cat) => ({
    label: cat.title,
    href: cat.href,
  }));

  return (
    <>
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* 1. Search Icon Button -> Triggers Interactive Quick Search Dialog */}
        <IconButton
          icon={<SearchIcon className="h-5 w-5" />}
          label="Search"
          onClick={() => setIsSearchOpen(true)}
        />

        {/* 2. User / Profile Icon Button -> Navigates to /my-account */}
        <IconButton
          icon={<UserIcon className="h-5 w-5" />}
          label="My Account"
          href="/my-account"
          className="hidden sm:flex"
        />

        {/* 3. Wishlist / Heart Icon Button (Static indicator for now, no standalone page) */}
        <IconButton
          icon={<HeartIcon className="h-5 w-5" />}
          label="Wishlist"
          count={wishlistCount}
          className="hidden sm:flex cursor-default"
        />

        {/* 4. Cart / Bag Icon Button -> Navigates to /cart */}
        <IconButton
          icon={<BagIcon className="h-5 w-5" />}
          label="Cart"
          count={cartCount}
          href="/cart"
        />
      </div>

      {/* Interactive Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-xs px-4 pt-20 pb-6 animate-fade-in">
          <div className="w-full max-w-2xl rounded-2xl bg-surface p-6 shadow-2xl border border-border flex flex-col gap-5">
            {/* Modal Header & Search Form */}
            <div className="flex items-center justify-between gap-4 border-b border-border/40 pb-4">
              <form onSubmit={handleSearchSubmit} className="flex flex-1 items-center gap-3">
                <SearchIcon className="h-5 w-5 text-brand shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, brands, or categories..."
                  className="w-full bg-transparent text-base sm:text-lg text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-brand text-white text-sm font-semibold hover:bg-brand-strong transition-colors cursor-pointer shrink-0"
                >
                  Search
                </button>
              </form>
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="rounded-full p-2 text-muted hover:bg-surface-alt hover:text-ink transition-colors cursor-pointer shrink-0"
                aria-label="Close search"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Quick Suggestions & Categories */}
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-bold text-muted uppercase tracking-wider">
                Popular Categories
              </span>
              <div className="flex flex-wrap gap-2">
                {quickCategories.map((cat) => (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      router.push(cat.href);
                    }}
                    className="px-3.5 py-1.5 rounded-full bg-brand-soft/50 text-brand text-xs font-semibold hover:bg-brand hover:text-white transition-colors cursor-pointer"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
