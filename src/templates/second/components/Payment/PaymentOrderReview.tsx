"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/templates/second/store/useCartStore";
import { useCheckoutStore } from "@/templates/second/store/useCheckoutStore";
import { ReturnArrowIcon } from "@/templates/second/components/Checkout/icons";
import EmptyState from "@/templates/second/components/ui/EmptyState";
import { formatMoney } from "@/lib/format";
import { routes } from "@/config/routes";

interface PaymentOrderReviewProps {
  returnHref?: string;
  /** Shown when the shopper has no saved address yet. */
  fallbackAddress?: string;
  className?: string;
}

export default function PaymentOrderReview({
  returnHref = routes.checkout,
  fallbackAddress = "No delivery address on file yet.",
  className = "",
}: PaymentOrderReviewProps) {
  const cartItems = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getShipping = useCartStore((state) => state.getShipping);
  const getTotalDiscount = useCartStore((state) => state.getTotalDiscount);

  const checkoutFormData = useCheckoutStore((state) => state.formData);

  // Always reflect the real cart. Showing a sample order total on an empty
  // cart would misrepresent what the shopper is about to pay for.
  const items = cartItems.map((item) => ({
    id: item.id,
    name: item.name,
    price: item.price,
    image: item.image,
    quantity: item.quantity,
  }));

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const discount = getTotalDiscount();
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  const addressSummary = checkoutFormData.address.trim()
    ? [checkoutFormData.address, checkoutFormData.upazilaThana, checkoutFormData.district]
        .filter(Boolean)
        .join(", ")
    : fallbackAddress;

  return (
    <div className={`flex flex-col gap-6 w-full ${className}`}>
      {/* Review Card */}
      <div className="flex flex-col gap-6 rounded-xl border border-border bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <h2 className="text-xl sm:text-2xl font-bold text-ink">
          Order Summary
        </h2>

        {/* Compact Product Rows */}
        {items.length === 0 && (
          <EmptyState
            title="Your cart is empty"
            description="Add something to your cart before continuing to payment."
            actionLabel="Browse products"
            actionHref={routes.category("all")}
          />
        )}
        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-border bg-white p-3.5 transition-shadow hover:shadow-2xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative h-10 w-10 shrink-0 rounded bg-surface-pale p-1 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="truncate text-sm font-semibold text-ink-soft">
                  {item.name}
                </span>
              </div>
              <span className="shrink-0 text-sm font-bold text-ink">
                {formatMoney(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        {/* Shipping Address Review */}
        <div className="flex flex-col gap-1 border-t border-line-faint pt-4">
          <span className="text-xs sm:text-sm font-medium text-body">
            Address
          </span>
          <p className="text-sm sm:text-base font-semibold text-ink">
            {addressSummary}
          </p>
        </div>

        {/* Shipment Method Review */}
        <div className="flex flex-col gap-1 border-t border-line-faint pt-4">
          <span className="text-xs sm:text-sm font-medium text-body">
            Shipment method
          </span>
          <p className="text-sm sm:text-base font-semibold text-ink">
            {shipping === 0 ? "Free" : "Standard Delivery"}
          </p>
        </div>

        {/* Itemized Bill Breakdown */}
        <div className="flex flex-col gap-3 border-t border-line-faint pt-4 text-sm sm:text-base">
          {/* Subtotal */}
          <div className="flex items-center justify-between text-subtle">
            <span>Subtotal</span>
            <span className="font-medium text-ink-deep-slate">
              {formatMoney(subtotal)}
            </span>
          </div>

          {/* Discount */}
          <div className="flex items-center justify-between text-subtle">
            <span>Discount</span>
            <span className="font-medium text-ink-deep-slate">
              -{formatMoney(discount)}
            </span>
          </div>

          {/* Shipment cost */}
          <div className="flex items-center justify-between text-subtle">
            <span>Shipment cost</span>
            <span className={`font-medium ${shipping === 0 ? "text-green-600 font-semibold" : "text-ink-deep-slate"}`}>
              {shipping === 0
                ? "Free"
                : formatMoney(shipping)}
            </span>
          </div>

          {/* Divider Line */}
          <div className="border-t border-border pt-3 mt-1 flex items-center justify-between">
            <span className="text-base font-bold text-ink-graphite">Grand Total</span>
            <span className="text-lg font-bold text-ink-graphite">
              {formatMoney(grandTotal)}
            </span>
          </div>
        </div>
      </div>

      {/* Return to Checkout Button */}
      <div>
        <Link
          href={returnHref}
          className="inline-flex h-12 items-center gap-2.5 rounded-lg border border-brand bg-white px-6 text-sm font-semibold text-brand transition-all hover:bg-brand-wash active:scale-95 shadow-2xs"
        >
          <ReturnArrowIcon className="h-4 w-4" />
          <span>Return to Checkout</span>
        </Link>
      </div>
    </div>
  );
}
