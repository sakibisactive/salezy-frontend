"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useUiStore } from "@/store/useUiStore";
import { useSearchStore } from "@/store/useSearchStore";
import { ALL_PRODUCTS } from "@/templates/second/lib/mock/categoryListing";
import { searchProducts } from "@/templates/second/lib/catalog";
import { formatMoney } from "@/lib/format";
import IconButton from "./IconButton";
import { SearchIcon, UserIcon, HeartIcon, BagIcon, CloseIcon } from "./icons";
import type { NavLink } from "@/templates/second/types/nav";
import { routes } from "@/config/routes";

interface HeaderActionsProps {
  quickCategories?: NavLink[];
  searchPlaceholder?: string;
  trendingSearches?: string[];
  accountHref?: string;
  cartHref?: string;
  wishlistHref?: string;
}

export default function HeaderActions({
  quickCategories = [],
  searchPlaceholder = "Search products, brands, or categories...",
  trendingSearches,
  accountHref = routes.account,
  cartHref = routes.cart,
  wishlistHref = routes.accountTab("wishlist"),
}: HeaderActionsProps) {
  const isSearchOpen = useUiStore((state) => state.isSearchOpen);
  const setIsSearchOpen = useUiStore((state) => state.setSearchOpen);
  const searchQuery = useSearchStore((state) => state.query);
  const setSearchQuery = useSearchStore((state) => state.setQuery);
  const addRecentSearch = useSearchStore((state) => state.addRecentSearch);
  const recentSearches = useSearchStore((state) => state.recentSearches);

  const router = useRouter();

  const cartCount = useCartStore((state) => state.count);
  const wishlistCount = useWishlistStore((state) => state.ids.length);
  const sessionUser = useAuthStore((state) => state.user);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSearchOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isSearchOpen, setIsSearchOpen]);

  const dynamicTrendingSearches = useMemo(() => {
    if (trendingSearches && trendingSearches.length > 0) return trendingSearches;
    const candidates = ALL_PRODUCTS
      .filter((p) => p.badges.includes("best-selling") || p.badges.includes("deal") || p.reviewCount >= 100)
      .sort((a, b) => b.reviewCount - a.reviewCount || b.rating - a.rating);

    const terms = new Set<string>();
    for (const p of candidates) {
      const simplified = p.name
        .replace(/\b(\d+gb|\d+tb|black|white|titanium|gold|blue|silver|purple|red|space gray|graphite|mint|peach)\b/gi, "")
        .replace(/["\\]+/g, "")
        .trim()
        .split(/\s+/)
        .slice(0, 3)
        .join(" ");
      if (simplified && simplified.length > 3 && !terms.has(simplified)) {
        terms.add(simplified);
      }
      if (terms.size >= 6) break;
    }
    return Array.from(terms);
  }, [trendingSearches]);

  const trimmedQuery = searchQuery.trim();
  const matchedProducts = useMemo(() => {
    if (!trimmedQuery) return [];
    return searchProducts(ALL_PRODUCTS, trimmedQuery);
  }, [trimmedQuery]);

  const displayedMatches = matchedProducts.slice(0, 6);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!trimmedQuery) return;
    addRecentSearch(trimmedQuery);
    setIsSearchOpen(false);
    router.push(routes.search(trimmedQuery));
  };

  const handleSelectProduct = (href: string) => {
    setIsSearchOpen(false);
    if (trimmedQuery) addRecentSearch(trimmedQuery);
    setSearchQuery("");
    router.push(href);
  };

  return (
    <>
      <div className="flex items-center gap-2 sm:gap-2.5">
        <IconButton
          icon={<SearchIcon className="h-5 w-5" />}
          label="Search products"
          onClick={() => setIsSearchOpen(true)}
        />

        <IconButton
          icon={
            sessionUser ? (
              <span className="text-xs font-bold">{sessionUser.avatarInitials}</span>
            ) : (
              <UserIcon className="h-5 w-5" />
            )
          }
          label={sessionUser ? `Account — ${sessionUser.fullName}` : "Sign in"}
          href={sessionUser ? accountHref : routes.signIn}
          className="hidden sm:flex"
        />

        <IconButton
          icon={<HeartIcon className="h-5 w-5" />}
          label="Wishlist"
          count={wishlistCount}
          href={wishlistHref}
          className="hidden sm:flex"
        />

        <IconButton
          icon={<BagIcon className="h-5 w-5" />}
          label="Cart"
          count={cartCount}
          href={cartHref}
        />
      </div>

      {isSearchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search catalog"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-xs px-4 pt-16 sm:pt-20 pb-6 animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsSearchOpen(false);
          }}
        >
          <div className="w-full max-w-2xl max-h-[85vh] rounded-2xl bg-surface p-5 sm:p-6 shadow-2xl border border-border flex flex-col gap-4 overflow-hidden animate-scale-up">
            <div className="flex items-center justify-between gap-3 border-b border-border/40 pb-4 shrink-0">
              <form onSubmit={handleSearchSubmit} className="flex flex-1 items-center gap-3">
                <SearchIcon className="h-5 w-5 text-brand shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full bg-transparent text-base sm:text-lg text-ink placeholder:text-muted focus:outline-none"
                />
                {trimmedQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="p-1 rounded-full text-muted hover:text-ink hover:bg-surface-alt transition-colors cursor-pointer text-xs"
                  >
                    ✕
                  </button>
                )}
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-brand text-white text-sm font-semibold hover:bg-brand-strong transition-colors cursor-pointer shrink-0 shadow-xs"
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

            <div className="flex-1 overflow-y-auto [scrollbar-width:thin] pr-1 flex flex-col gap-4">
              {trimmedQuery ? (
                displayedMatches.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between px-1 text-xs font-bold text-muted uppercase tracking-wider">
                      <span>Matching Products ({matchedProducts.length})</span>
                      <span className="text-[11px] font-normal lowercase text-placeholder">
                        click to view product
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      {displayedMatches.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => handleSelectProduct(product.href)}
                          className="flex items-center gap-3.5 p-2.5 rounded-xl border border-border/30 hover:border-brand/40 bg-surface hover:bg-surface-tint transition-all cursor-pointer group"
                        >
                          <div className="relative h-14 w-14 shrink-0 rounded-lg bg-surface-muted overflow-hidden border border-border/40">
                            <Image
                              src={product.imageSrc}
                              alt={product.imageAlt}
                              fill
                              sizes="56px"
                              quality={95}
                              className="w-full h-full object-fill group-hover:scale-105 transition-transform duration-200"
                            />
                          </div>

                          <div className="flex flex-1 min-w-0 flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-brand">
                                {product.brand}
                              </span>
                              <span className="text-[11px] text-muted">•</span>
                              <span className="text-[11px] text-muted capitalize">
                                {product.category}
                              </span>
                            </div>

                            <p className="line-clamp-1 text-sm font-semibold text-ink group-hover:text-brand transition-colors">
                              {product.name}
                            </p>

                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-danger">
                                {formatMoney(product.price)}
                              </span>
                              {product.originalPrice && product.originalPrice > product.price && (
                                <span className="text-xs text-muted line-through">
                                  {formatMoney(product.originalPrice)}
                                </span>
                              )}
                            </div>
                          </div>

                          <span className="hidden sm:inline-block text-xs font-semibold text-brand opacity-0 group-hover:opacity-100 transition-opacity shrink-0 pr-2">
                            View →
                          </span>
                        </div>
                      ))}
                    </div>

                    {matchedProducts.length > displayedMatches.length && (
                      <button
                        type="button"
                        onClick={() => handleSearchSubmit()}
                        className="mt-1 w-full py-2.5 px-4 rounded-xl border border-brand/30 bg-brand/5 text-brand text-xs font-bold hover:bg-brand hover:text-white transition-colors cursor-pointer text-center"
                      >
                        View all {matchedProducts.length} results for “{trimmedQuery}” →
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="py-10 text-center flex flex-col items-center gap-2.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-alt text-muted">
                      <SearchIcon className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-semibold text-ink">
                      No products found for “{trimmedQuery}”
                    </p>
                    <p className="text-xs text-muted max-w-sm">
                      Try searching with different keywords, brands (e.g. Apple, Samsung, Sony), or explore categories below.
                    </p>
                  </div>
                )
              ) : (
                <div className="flex flex-col gap-5 py-2">
                  {recentSearches.length > 0 && (
                    <div className="flex flex-col gap-2.5">
                      <span className="text-xs font-bold text-muted uppercase tracking-wider">
                        Recent Searches
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => setSearchQuery(term)}
                            className="px-3.5 py-1.5 rounded-full border border-brand/40 bg-brand/5 text-brand text-xs font-medium hover:bg-brand hover:text-white transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold text-muted uppercase tracking-wider">
                      Trending Searches
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {dynamicTrendingSearches.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => {
                            setSearchQuery(term);
                          }}
                          className="px-3.5 py-1.5 rounded-full border border-border/50 bg-surface-alt text-body text-xs font-medium hover:border-brand hover:text-brand transition-colors cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>

                  {quickCategories.length > 0 && (
                    <div className="flex flex-col gap-2.5">
                      <span className="text-xs font-bold text-muted uppercase tracking-wider">
                        Popular Categories
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {quickCategories.map((cat) => (
                          <button
                            key={cat.href}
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
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
