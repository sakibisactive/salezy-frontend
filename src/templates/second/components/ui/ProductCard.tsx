"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/templates/second/types/product";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useUiStore } from "@/store/useUiStore";
import { QuickViewIcon, WishlistIcon } from "@/templates/second/components/ui/productIcons";
import StarRating from "@/templates/second/components/ui/StarRating";
import PriceDisplay from "@/templates/second/components/ui/PriceDisplay";

interface ProductCardProps {
  product: Product;
  eager?: boolean;
}

export default function ProductCard({ product, eager = false }: ProductCardProps) {
  const isWishlisted = useWishlistStore((state) => state.ids.includes(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const openQuickView = useUiStore((state) => state.openQuickView);

  return (
    <div className="group flex w-full max-w-[282px] flex-col items-center gap-[15px] rounded-xl border-[0.5px] border-brand/40 bg-surface p-4 shadow-[0_4px_12px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.07)] transition-shadow hover:shadow-md">
      <div className="relative flex w-full max-w-[250px] aspect-[250/232] items-center justify-center rounded-lg bg-surface-muted overflow-hidden">
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
          loading={eager ? "eager" : "lazy"}
          quality={95}
          className="w-full h-full object-fill transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-[11px] right-[10px] z-10 flex flex-col gap-[7px]">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-pressed={isWishlisted}
            aria-label={`Add ${product.name} to wishlist`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface shadow-sm transition-transform active:scale-90 hover:shadow cursor-pointer"
          >
            <WishlistIcon
              filled={isWishlisted}
              className={`h-[18px] w-[18px] transition-colors ${isWishlisted ? "text-brand" : "text-body hover:text-brand"}`}
            />
          </button>

          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface shadow-sm transition-transform active:scale-90 hover:shadow cursor-pointer"
          >
            <QuickViewIcon className="h-[18px] w-[18px] text-ink" />
          </button>
        </div>
      </div>

      <div className="flex w-full flex-col gap-[7px]">
        <Link href={product.href} className="tap-target line-clamp-1 text-base font-medium leading-6 text-ink hover:text-brand">
          {product.name}
        </Link>
        <PriceDisplay
          price={product.price}
          originalPrice={product.originalPrice}
          size="sm"
          variant="danger"
        />
        <StarRating
          rating={product.rating}
          reviewCount={product.reviewCount}
          showCount
          size="md"
        />
      </div>
    </div>
  );
}
