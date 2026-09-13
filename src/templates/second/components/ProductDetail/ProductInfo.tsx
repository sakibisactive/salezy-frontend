"use client";

import { useState } from "react";
import type { ProductDetailData } from "@/templates/second/types/productDetail";
import { useWishlistStore } from "@/templates/second/store/useWishlistStore";
import { useCartStore } from "@/templates/second/store/useCartStore";
import { WishlistIcon } from "@/templates/second/components/ui/productIcons";
import PriceDisplay from "@/templates/second/components/ui/PriceDisplay";
import QuantitySelector from "@/templates/second/components/ui/QuantitySelector";
import { DEFAULT_MAX_ORDER_QUANTITY } from "@/config/commerce";
import {
  AppleIcon,
  ScreenIcon,
  CpuIcon,
  MainCameraIcon,
  FrontCameraIcon,
  CoresIcon,
  BatteryIcon,
  DeliveryIcon,
  StockIcon,
  GuaranteeIcon,
} from "@/templates/second/components/ProductDetail/icons";

interface ProductInfoProps {
  product: ProductDetailData;
}

const QUICK_SPEC_ICONS = {
  screen: ScreenIcon,
  cpu: CpuIcon,
  mainCamera: MainCameraIcon,
  frontCamera: FrontCameraIcon,
  cores: CoresIcon,
  battery: BatteryIcon,
};

export default function ProductInfo({ product }: ProductInfoProps) {
  const [selectedColor, setSelectedColor] = useState(product.defaultColorId || product.colors[0]?.id);
  const [selectedRegion, setSelectedRegion] = useState(product.defaultRegionId || product.regions[0]?.id);
  const [selectedStorage, setSelectedStorage] = useState(product.defaultStorageId || product.storages[0]?.id);
  const [quantity, setQuantity] = useState(1);

  // The stepper ceiling is whichever is lowest: units in stock, a per-order
  // cap, or the store-wide default. Out-of-stock products allow no quantity.
  const maxQuantity = Math.max(
    1,
    Math.min(
      product.stock ?? DEFAULT_MAX_ORDER_QUANTITY,
      product.maxOrderQuantity ?? DEFAULT_MAX_ORDER_QUANTITY
    )
  );
  const canPurchase = product.inStock && maxQuantity > 0;
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const isWishlisted = useWishlistStore((state) => state.ids.includes(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    if (!canPurchase) return;

    const isFreeDelivery = product.serviceBadges?.some((b) => 
      b.id === "badge-delivery" || (b.title && b.title.toLowerCase().includes("free delivery"))
    ) ?? true;

    const selectedColorObj = product.colors?.find((c) => c.id === selectedColor);
    const selectedStorageObj = product.storages?.find((s) => s.id === selectedStorage);

    addItem({
      productId: product.id,
      name: `${product.name}${selectedStorageObj ? ` ${selectedStorageObj.name}` : ""}`,
      slug: product.slug,
      image: product.images[0]?.src || "/second/images/categories/laptops.png",
      price: product.price,
      originalPrice: product.originalPrice,
      quantity: Math.min(quantity, maxQuantity),
      stock: product.stock,
      color: selectedColorObj?.name,
      colorHex: selectedColorObj?.hex,
      freeDelivery: isFreeDelivery,
      guaranteed: true,
    });

    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Brand & Title */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-sm font-semibold tracking-wider text-ink">
          <AppleIcon className="h-4 w-4" />
          <span>{product.brand}</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-[36px] lg:leading-[44px]">
          {product.name}
        </h2>
      </div>

      {/* Pricing Row: Price on Left, Discount Emblem + % on Right */}
      <PriceDisplay
        price={product.price}
        originalPrice={product.originalPrice}
        discountPercentage={product.discountPercentage}
        showDiscountBadge
        size="xl"
        variant="ink"
      />

      {/* Color Selector Card */}
      {product.colors && product.colors.length > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-border/40 bg-surface p-4 shadow-2xs">
          <span className="text-sm font-medium text-ink">Select color:</span>
          <div className="flex flex-wrap items-center gap-2.5">
            {product.colors.map((color) => {
              const isSelected = color.id === selectedColor;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setSelectedColor(color.id)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isSelected
                      ? "border-brand bg-brand-soft/50 text-brand shadow-xs"
                      : "border-border/40 bg-surface text-ink hover:border-brand/40"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/10 shadow-inner"
                    style={{ backgroundColor: color.hex }}
                    aria-hidden="true"
                  />
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Region Selector Card */}
      {product.regions && product.regions.length > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-border/40 bg-surface p-4 shadow-2xs">
          <span className="text-sm font-medium text-ink">Region:</span>
          <div className="flex flex-wrap items-center gap-2.5">
            {product.regions.map((region) => {
              const isSelected = region.id === selectedRegion;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setSelectedRegion(region.id)}
                  aria-pressed={isSelected}
                  className={`rounded-lg border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isSelected
                      ? "border-brand bg-brand-soft/50 text-brand shadow-xs"
                      : "border-border/40 bg-surface text-ink hover:border-brand/40"
                  }`}
                >
                  {region.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Storage Selector Card */}
      {product.storages && product.storages.length > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-border/40 bg-surface p-4 shadow-2xs">
          <span className="text-sm font-medium text-ink">Storage:</span>
          <div className="flex flex-wrap items-center gap-2.5">
            {product.storages.map((storage) => {
              const isSelected = storage.id === selectedStorage;
              return (
                <button
                  key={storage.id}
                  type="button"
                  onClick={() => setSelectedStorage(storage.id)}
                  aria-pressed={isSelected}
                  className={`rounded-lg border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isSelected
                      ? "border-brand bg-brand-soft/50 text-brand shadow-xs"
                      : "border-border/40 bg-surface text-ink hover:border-brand/40"
                  }`}
                >
                  {storage.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick Specs Grid (2x3) */}
      {product.quickSpecs && product.quickSpecs.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {product.quickSpecs.map((spec) => {
            const Icon = QUICK_SPEC_ICONS[spec.icon] || ScreenIcon;
            return (
              <div
                key={spec.id}
                className="flex items-center gap-3.5 rounded-xl border border-border/40 bg-surface-muted/40 p-3.5 transition-colors hover:bg-surface-muted/70"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-body shadow-2xs">
                  <Icon className="h-5 w-5 text-body" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted">{spec.label}</span>
                  <span className="text-xs font-semibold text-ink sm:text-sm">{spec.value}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Short Description */}
      {product.shortDescription && (
        <p className="text-xs leading-relaxed text-body sm:text-sm">
          {isDescExpanded
            ? product.shortDescription
            : `${product.shortDescription.slice(0, 160)}...`}
          <button
            type="button"
            onClick={() => setIsDescExpanded(!isDescExpanded)}
            className="ml-1.5 font-bold text-ink underline transition-colors hover:text-brand"
          >
            {isDescExpanded ? "Less" : "More..."}
          </button>
        </p>
      )}

      {/* Quantity & Action Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Quantity Stepper */}
        <QuantitySelector
          value={Math.min(quantity, maxQuantity)}
          onChange={setQuantity}
          variant="vertical"
          min={1}
          max={maxQuantity}
          disabled={!canPurchase}
        />

        {/* Add to Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={isWishlisted}
          className={`flex h-13 flex-1 items-center justify-center gap-2 rounded-xl border font-semibold transition-all active:scale-95 ${
            isWishlisted
              ? "border-brand bg-brand text-white shadow-sm"
              : "border-brand bg-surface text-brand hover:bg-brand-soft/40"
          }`}
        >
          <WishlistIcon filled={isWishlisted} className="h-5 w-5" />
          <span>{isWishlisted ? "Wishlisted" : "Add to Wishlist"}</span>
        </button>

        {/* Add to Cart Button */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!canPurchase}
          className="flex h-13 flex-1 items-center justify-center gap-2 rounded-xl bg-brand font-semibold text-white shadow-md transition-all hover:bg-brand-strong active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>{canPurchase ? "Add to Cart" : "Out of Stock"}</span>
        </button>
      </div>

      {/* Toast confirmation */}
      {addedToast && (
        <div className="rounded-lg bg-green-50 p-2.5 text-center text-xs font-medium text-green-800 animate-fadeIn">
          ✓ Added {quantity} item{quantity > 1 ? "s" : ""} to your cart!
        </div>
      )}

      {/* Service Badges with Dedicated Color Boxes */}
      {product.serviceBadges && product.serviceBadges.length > 0 && (
        <div className="grid grid-cols-1 gap-3 border-t border-border/30 pt-4 sm:grid-cols-3">
          {/* Free Delivery */}
          <div className="flex items-center gap-3 rounded-xl border border-border/30 bg-surface p-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF4EB] text-brand">
              <DeliveryIcon className="h-5 w-5" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-xs font-medium text-body">
                {product.serviceBadges[0]?.title || "Free Delivery"}
              </span>
              <span className="truncate text-sm font-bold text-ink">
                {product.serviceBadges[0]?.subtitle || "1-2 day"}
              </span>
            </div>
          </div>

          {/* In Stock */}
          <div className="flex items-center gap-3 rounded-xl border border-border/30 bg-surface p-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2B7FFF]">
              <StockIcon className="h-5 w-5 text-[#2B7FFF]" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-xs font-medium text-body">
                {product.serviceBadges[1]?.title || "In Stock"}
              </span>
              <span className="truncate text-sm font-bold text-ink">
                {product.serviceBadges[1]?.subtitle || "Today"}
              </span>
            </div>
          </div>

          {/* Guaranteed */}
          <div className="flex items-center gap-3 rounded-xl border border-border/30 bg-surface p-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A]">
              <GuaranteeIcon className="h-5 w-5 text-[#16A34A]" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-xs font-medium text-body">
                {product.serviceBadges[2]?.title || "Guaranteed"}
              </span>
              <span className="truncate text-sm font-bold text-ink">
                {product.serviceBadges[2]?.subtitle || "1 year"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
