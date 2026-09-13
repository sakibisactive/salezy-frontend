"use client";

import Image from "next/image";
import Link from "next/link";
import type { CartItem } from "@/templates/second/types/cart";
import PriceDisplay from "@/templates/second/components/ui/PriceDisplay";
import QuantitySelector from "@/templates/second/components/ui/QuantitySelector";
import { DEFAULT_MAX_ORDER_QUANTITY } from "@/config/commerce";
import {
  DeliveryTruckIcon,
  GuaranteedBadgeIcon,
  DeleteItemIcon,
} from "./icons";

interface CartItemCardProps {
  item: CartItem;
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onRemove: (id: string) => void;
}

export default function CartItemCard({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemCardProps) {

  return (
    <article className="group relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-border/80 bg-surface p-4 sm:p-5 transition-shadow hover:shadow-sm">
      {/* Delete / Remove Action Button */}
      <button
        type="button"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.name} from cart`}
        className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 flex h-8 w-8 items-center justify-center rounded bg-[#FCE9ED] text-[#E5254B] transition-all hover:bg-[#F9CCD5] active:scale-90"
      >
        <DeleteItemIcon className="h-4 w-4" />
      </button>

      {/* Main Item Info */}
      <div className="flex w-full items-start gap-4 sm:items-center sm:gap-6 pr-10 sm:pr-0">
        {/* Thumbnail Image */}
        <Link
          href={`/product/${item.slug}`}
          className="relative flex h-[100px] w-[100px] sm:h-[130px] sm:w-[130px] md:h-[150px] md:w-[150px] shrink-0 items-center justify-center rounded-lg bg-surface-pale p-2 transition-transform group-hover:scale-[1.02]"
        >
          <Image
            src={item.image}
            alt={item.name}
            width={140}
            height={140}
            className="h-full w-full object-contain"
            sizes="(max-width: 640px) 100px, 150px"
          />
        </Link>

        {/* Details Column */}
        <div className="flex flex-1 flex-col gap-2">
          {/* Title */}
          <Link
            href={`/product/${item.slug}`}
            className="line-clamp-2 text-sm sm:text-base font-semibold text-ink transition-colors hover:text-brand"
          >
            {item.name}
          </Link>

          {/* Color / Variant */}
          {item.color && (
            <div className="flex items-center gap-2 text-xs sm:text-sm text-subtle">
              <span
                className="h-3.5 w-3.5 rounded-full border border-black/10 shadow-xs"
                style={{ backgroundColor: item.colorHex || "#594F63" }}
                aria-hidden="true"
              />
              <span>{item.color}</span>
            </div>
          )}

          {/* Delivery & Guarantee Badges */}
          <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs text-subtle">
            {item.freeDelivery !== false && (
              <div className="flex items-center gap-1.5">
                <DeliveryTruckIcon className="h-4 w-4 shrink-0" />
                <span>Free Delivery</span>
              </div>
            )}
            {item.guaranteed !== false && (
              <div className="flex items-center gap-1.5">
                <GuaranteedBadgeIcon className="h-4 w-4 shrink-0" />
                <span>Guaranteed</span>
              </div>
            )}
          </div>

          {/* Price details */}
          <PriceDisplay
            price={item.price}
            originalPrice={item.originalPrice}
            formatDecimals
            size="lg"
            variant="ink"
            className="pt-1"
          />
        </div>
      </div>

      {/* Quantity Stepper Controls */}
      <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end sm:pt-12">
        <span className="text-xs font-medium text-muted sm:hidden">Quantity:</span>
        <QuantitySelector
          value={item.quantity}
          onChange={(newVal) => onUpdateQuantity(item.id, newVal)}
          onMinReached={() => onRemove(item.id)}
          variant="horizontal"
          min={1}
          max={item.stock ?? DEFAULT_MAX_ORDER_QUANTITY}
        />
      </div>
    </article>
  );
}
