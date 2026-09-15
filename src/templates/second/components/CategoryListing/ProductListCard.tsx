"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/templates/second/types/product";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useUiStore } from "@/store/useUiStore";
import { QuickViewIcon, WishlistIcon } from "@/templates/second/components/ui/productIcons";
import StarRating from "@/templates/second/components/ui/StarRating";
import PriceDisplay from "@/templates/second/components/ui/PriceDisplay";
import Badge from "@/templates/second/components/ui/Badge";

interface ProductListCardProps {
  product: Product;
  eager?: boolean;
}

export default function ProductListCard({ product, eager = false }: ProductListCardProps) {
  const isWishlisted = useWishlistStore((state) => state.ids.includes(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const openQuickView = useUiStore((state) => state.openQuickView);

  return (
    <div className="flex w-full flex-col sm:flex-row items-center justify-between gap-6 rounded-xl border border-border/40 bg-surface p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all hover:shadow-md">

      <div className="relative flex h-32 w-32 sm:h-36 sm:w-36 shrink-0 items-center justify-center rounded-lg bg-surface-muted overflow-hidden">
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          sizes="144px"
          loading={eager ? "eager" : "lazy"}
          quality={95}
          className="w-full h-full object-fill"
        />
        <div className="absolute top-2 right-2 z-10 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-pressed={isWishlisted}
            aria-label={`Add ${product.name} to wishlist`}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-surface shadow-sm transition-transform active:scale-90 hover:shadow cursor-pointer"
          >
            <WishlistIcon
              filled={isWishlisted}
              className={`h-4 w-4 transition-colors ${
                isWishlisted ? "text-brand" : "text-body hover:text-brand"
              }`}
            />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-surface shadow-sm transition-transform active:scale-90 hover:shadow cursor-pointer"
          >
            <QuickViewIcon className="h-4 w-4 text-ink" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center sm:items-start text-center sm:text-left gap-2">
        <Link
          href={product.href}
          className="text-base font-semibold text-ink transition-colors hover:text-brand"
        >
          {product.name}
        </Link>

        <StarRating
          rating={product.rating}
          reviewCount={product.reviewCount}
          showCount
          countFormat="reviews"
          size="sm"
        />

        <Badge status="In Stock" size="xs" />
      </div>

      <div className="flex shrink-0 flex-col items-center sm:items-end justify-between gap-3 sm:min-w-[140px]">
        <PriceDisplay
          price={product.price}
          originalPrice={product.originalPrice}
          size="md"
          variant="brand"
        />
        <Link
          href={product.href}
          className="rounded-lg bg-brand px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-strong"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
