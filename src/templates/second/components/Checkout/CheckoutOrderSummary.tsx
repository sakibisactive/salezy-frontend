"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/templates/second/store/useCartStore";
import { useCheckoutStore } from "@/templates/second/store/useCheckoutStore";
import { validatePromoCode } from "@/templates/second/lib/api/cart";
import { formatMoney } from "@/lib/format";

interface CheckoutOrderSummaryProps {
  paymentHref?: string;
  className?: string;
}

export default function CheckoutOrderSummary({
  paymentHref = "/payment",
  className = "",
}: CheckoutOrderSummaryProps) {
  const router = useRouter();

  // Cart store
  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getShipping = useCartStore((state) => state.getShipping);
  const getTotalDiscount = useCartStore((state) => state.getTotalDiscount);
  const promoCode = useCartStore((state) => state.promoCode);
  const applyPromo = useCartStore((state) => state.applyPromo);
  const removePromo = useCartStore((state) => state.removePromo);

  // Checkout store
  const validate = useCheckoutStore((state) => state.validate);

  // Local discount input
  const [promoInput, setPromoInput] = useState("");
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  const subtotal = items.length > 0 ? getSubtotal() : 519.52;
  const shipping = items.length > 0 ? getShipping() : 0;
  const discount = getTotalDiscount();
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    setIsApplying(true);
    setPromoMessage(null);

    const result = await validatePromoCode(promoInput);
    setIsApplying(false);

    if (result.valid) {
      let discountVal = 0;
      if (result.discountPercentage) {
        discountVal = Math.round((subtotal * result.discountPercentage) / 100);
      } else if (result.discountAmount) {
        discountVal = result.discountAmount;
      }
      applyPromo(promoInput.trim().toUpperCase(), discountVal);
      setPromoMessage({ text: result.message || "Promo code applied!", isError: false });
      setPromoInput("");
    } else {
      setPromoMessage({ text: result.message || "Invalid discount code", isError: true });
    }
  };

  const handleContinueToPay = () => {
    const isValid = validate();
    if (isValid) {
      router.push(paymentHref);
    } else {
      // Scroll to form error smoothly
      window.scrollTo({ top: 200, behavior: "smooth" });
    }
  };

  return (
    <aside
      aria-label="Your Order Summary"
      className={`flex flex-col gap-6 rounded-xl border border-border bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)] ${className}`}
    >
      <h2 className="text-xl sm:text-2xl font-bold text-ink">
        Your Order
      </h2>

      {/* Mini Order Items List */}
      <div className="flex flex-col gap-3.5 max-h-[340px] overflow-y-auto pr-1">
        {items.map((item) => {
          const formattedLastPrice = item.originalPrice
            ? formatMoney(item.originalPrice)
            : null;
          const formattedNewPrice = `$ ${item.price.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`;

          return (
            <div
              key={item.id}
              className="flex items-center gap-3.5 rounded-xl border border-border bg-white p-3.5 transition-shadow hover:shadow-xs"
            >
              {/* Product Thumbnail */}
              <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-lg bg-surface-pale p-1.5 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Product Details */}
              <div className="flex flex-1 flex-col gap-1 overflow-hidden">
                <h3 className="line-clamp-2 text-xs sm:text-sm font-semibold text-ink">
                  {item.name}
                </h3>
                <div className="flex items-center justify-between text-xs text-body">
                  <span>{item.color || "Standard"}</span>
                  <span className="font-medium">×{item.quantity}</span>
                </div>
                <div className="flex items-baseline gap-2 pt-0.5">
                  {formattedLastPrice && (
                    <span className="text-[11px] text-ink-muted line-through">
                      {formattedLastPrice}
                    </span>
                  )}
                  <span className="text-xs sm:text-sm font-bold text-ink">
                    {formattedNewPrice}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Discount Code Input Row */}
      <div className="flex flex-col gap-2 border-t border-line-faint pt-4">
        {promoCode ? (
          <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50/60 px-4 py-2.5 text-sm">
            <span className="font-medium text-green-800">
              Code: {promoCode}
            </span>
            <button
              type="button"
              onClick={removePromo}
              className="text-xs font-semibold text-danger hover:underline"
            >
              Remove
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyPromo} className="flex gap-2">
            <input
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Discount code"
              className="h-12 flex-1 rounded-lg border border-border bg-white px-4 text-sm text-ink placeholder:text-body focus:border-brand focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={isApplying || !promoInput.trim()}
              className="flex h-12 items-center justify-center rounded-lg border border-brand bg-white px-6 text-xs sm:text-sm font-semibold text-brand transition-all hover:bg-brand-wash active:scale-95 disabled:opacity-50"
            >
              {isApplying ? "..." : "Apply"}
            </button>
          </form>
        )}
        {promoMessage && (
          <p
            className={`text-xs ${
              promoMessage.isError ? "text-danger" : "text-green-600"
            }`}
          >
            {promoMessage.text}
          </p>
        )}
      </div>

      {/* Bill Breakdown */}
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

        {/* Shipment Cost */}
        <div className="flex items-center justify-between text-subtle">
          <span>Shipment cost</span>
          <span className={`font-medium ${shipping === 0 ? "text-green-600 font-semibold" : "text-ink-deep-slate"}`}>
            {shipping === 0
              ? "Free"
              : formatMoney(shipping)}
          </span>
        </div>

        {/* Divider Line (Line 18 in Figma) */}
        <div className="border-t border-border pt-3 mt-1 flex items-center justify-between">
          <span className="text-base font-bold text-ink-graphite">Grand Total</span>
          <span className="text-lg font-bold text-ink-graphite">
            {formatMoney(grandTotal)}
          </span>
        </div>
      </div>

      {/* Primary Action Button */}
      <button
        type="button"
        onClick={handleContinueToPay}
        className="flex h-14 w-full items-center justify-center rounded-lg bg-brand text-base font-semibold text-white shadow-sm transition-all hover:bg-brand-strong hover:shadow active:scale-[0.99]"
      >
        Continue to pay
      </button>
    </aside>
  );
}
