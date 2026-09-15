"use client";

import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/format";
import { BUY_LABEL } from "@/templates/first/lib/constants";
import type { Product } from "@/templates/first/types";
import { useCartStore } from "@/store/useCartStore";

export interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleBuyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: product.id,
      name: product.title,
      slug: product.id,
      image: product.image.src,
      price: product.price,
      quantity: 1,
    });
  };

  return (
    <article className="relative flex h-[363px] w-full flex-col justify-between rounded-xl border border-brand/30 bg-surface p-4 shadow-card transition-all hover:border-brand hover:shadow-md">
      <h3 className="h-12 line-clamp-2 text-base font-semibold text-ink-title leading-6">
        <Link
          href={product.href}
          className="transition-colors hover:text-brand focus-visible:outline-none after:absolute after:inset-0 after:rounded-xl"
        >
          {product.title}
        </Link>
      </h3>

      <div className="relative h-[184px] w-full overflow-hidden bg-surface">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(min-width: 1280px) 252px, (min-width: 640px) 33vw, 90vw"
          className="object-contain py-2"
        />
      </div>

      <div className="flex w-full items-center justify-between gap-2 pt-2">
        <p className="text-base font-bold whitespace-nowrap text-ink-title">
          {product.pricePrefix ? `${product.pricePrefix} ` : ""}
          {formatMoney(product.price, { currency: product.currency, decimals: false })}
        </p>
        <button
          type="button"
          onClick={handleBuyClick}
          className="relative z-10 flex shrink-0 items-center justify-center rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer"
        >
          {BUY_LABEL}
          <span className="sr-only"> {product.title}</span>
        </button>
      </div>
    </article>
  );
}
