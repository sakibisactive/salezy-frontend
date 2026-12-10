"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useUiStore, type QuickViewProduct } from "@/store/useUiStore";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { formatMoney } from "@/lib/format";

interface QuickViewContentProps {
  product: QuickViewProduct;
  onClose: () => void;
}

function QuickViewContent({ product, onClose }: QuickViewContentProps) {
  const addItem = useCartStore((state) => state.addItem);
  const isWishlisted = useWishlistStore((state) => state.has(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggle);

  const colors = product.colors || [];
  const defaultColor = colors[0]?.id || colors[0]?.name;

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(defaultColor);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const imageSrc =
    product.imageSrc ||
    product.image?.src ||
    (Array.isArray(product.images) && product.images[0]?.src) ||
    "/second/images/categories/laptops.webp";
  const name = product.name || product.title || "Product Details";
  const price = product.price ?? 0;
  const originalPrice = product.originalPrice;
  const rating = product.rating ?? 4.5;
  const reviewCount = product.reviewCount ?? 12;
  const href = product.href || `/product/${product.slug || product.id}`;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name,
      slug: product.slug || product.id,
      image: imageSrc,
      price,
      originalPrice,
      quantity,
      color: selectedColor,
      freeDelivery: Boolean(product.freeDelivery),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${name}`}
      className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl sm:flex-row max-h-[90vh]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-surface-alt text-muted hover:bg-surface-muted hover:text-ink transition-colors cursor-pointer"
        >
          ✕
        </button>

        <div className="relative flex aspect-square w-full sm:w-1/2 items-center justify-center bg-surface-muted p-6 shrink-0">
          <div className="relative h-full w-full">
            <Image
              src={imageSrc}
              alt={name}
              fill
              sizes="(max-width: 640px) 100vw, 320px"
              className="object-contain"
              quality={95}
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 overflow-y-auto">
          <div className="flex flex-col gap-3">
            {product.brand && (
              <span className="text-xs font-bold uppercase tracking-wider text-brand">
                {product.brand}
              </span>
            )}
            <h3 className="text-lg font-bold text-ink leading-snug">{name}</h3>

            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-danger">
                {formatMoney(price)}
              </span>
              {originalPrice && originalPrice > price && (
                <span className="text-sm text-muted line-through">
                  {formatMoney(originalPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-muted">
              <span className="text-amber-500 font-semibold">★ {rating.toFixed(1)}</span>
              <span>•</span>
              <span>{reviewCount} reviews</span>
            </div>

            {colors.length > 0 && (
              <div className="flex flex-col gap-1.5 pt-2">
                <span className="text-xs font-medium text-ink">Color</span>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c) => (
                    <button
                      key={c.id || c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.id || c.name)}
                      style={{ backgroundColor: c.hex }}
                      aria-label={c.name}
                      className={`h-6 w-6 rounded-full border-2 transition-transform cursor-pointer ${
                        selectedColor === (c.id || c.name)
                          ? "border-brand scale-110 shadow-xs"
                          : "border-border/40 hover:scale-105"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs font-medium text-ink">Quantity</span>
              <div className="flex items-center rounded-lg border border-border bg-surface-alt">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-2.5 py-1 text-sm font-bold text-muted hover:text-ink cursor-pointer"
                >
                  −
                </button>
                <span className="w-8 text-center text-xs font-semibold text-ink">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-2.5 py-1 text-sm font-bold text-muted hover:text-ink cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 rounded-xl bg-brand py-2.5 px-4 text-xs font-semibold text-white transition-opacity hover:opacity-90 shadow-sm cursor-pointer text-center"
              >
                Add to Cart
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                  isWishlisted
                    ? "border-brand bg-brand/10 text-brand"
                    : "border-border bg-surface-alt text-muted hover:text-brand"
                }`}
              >
                <svg className="h-5 w-5" fill={isWishlisted ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
              </button>
            </div>

            <Link
              href={href}
              onClick={onClose}
              className="text-center text-xs font-semibold text-brand hover:underline pt-1"
            >
              View Full Product Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QuickViewModal() {
  const product = useUiStore((state) => state.quickViewProduct);
  const closeQuickView = useUiStore((state) => state.closeQuickView);

  if (!product) return null;

  return <QuickViewContent key={product.id} product={product} onClose={closeQuickView} />;
}
