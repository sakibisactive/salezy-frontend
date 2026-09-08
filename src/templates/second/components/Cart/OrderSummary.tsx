"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/templates/second/store/useCartStore";
import { validatePromoCode, validateBonusCard } from "@/templates/second/lib/api/cart";

interface OrderSummaryProps {
  checkoutHref?: string;
  className?: string;
}

export default function OrderSummary({
  checkoutHref = "/checkout",
  className = "",
}: OrderSummaryProps) {
  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getTax = useCartStore((state) => state.getTax);
  const getShipping = useCartStore((state) => state.getShipping);
  const getTotalDiscount = useCartStore((state) => state.getTotalDiscount);
  const getTotal = useCartStore((state) => state.getTotal);

  const promoCode = useCartStore((state) => state.promoCode);
  const applyPromo = useCartStore((state) => state.applyPromo);
  const removePromo = useCartStore((state) => state.removePromo);

  const bonusCard = useCartStore((state) => state.bonusCard);
  const applyBonus = useCartStore((state) => state.applyBonus);
  const removeBonus = useCartStore((state) => state.removeBonus);

  // Local input state
  const [promoInput, setPromoInput] = useState("");
  const [bonusInput, setBonusInput] = useState("");
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [bonusMessage, setBonusMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [isApplyingBonus, setIsApplyingBonus] = useState(false);

  const subtotal = getSubtotal();
  const tax = getTax();
  const shipping = getShipping();
  const discount = getTotalDiscount();
  const total = getTotal();

  // Auto-apply or apply on Enter / blur for promo code without requiring button
  const handlePromoBlurOrSubmit = async () => {
    if (!promoInput.trim()) return;
    const result = await validatePromoCode(promoInput);
    if (result.valid) {
      let discountVal = 0;
      if (result.discountPercentage) {
        discountVal = Math.round((subtotal * result.discountPercentage) / 100);
      } else if (result.discountAmount) {
        discountVal = result.discountAmount;
      }
      applyPromo(promoInput.trim().toUpperCase(), discountVal);
      setPromoMessage({ text: result.message || "Promo applied!", isError: false });
      setPromoInput("");
    } else {
      setPromoMessage({ text: result.message || "Invalid promo code", isError: true });
    }
  };

  const handleApplyBonus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bonusInput.trim()) return;
    setIsApplyingBonus(true);
    setBonusMessage(null);

    const result = await validateBonusCard(bonusInput);
    setIsApplyingBonus(false);

    if (result.valid) {
      applyBonus(bonusInput.trim(), result.discountAmount || 25);
      setBonusMessage({ text: result.message || "Bonus card applied!", isError: false });
      setBonusInput("");
    } else {
      setBonusMessage({ text: result.message || "Invalid bonus card", isError: true });
    }
  };

  const isCartEmpty = items.length === 0;

  return (
    <aside
      aria-label="Order Summary"
      className={`flex flex-col gap-6 rounded-xl border border-[#F0F2F6] bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)] ${className}`}
    >
      <h2 className="text-xl sm:text-2xl font-bold text-ink">
        Order Summary
      </h2>

      {/* Inputs Section */}
      <div className="flex flex-col gap-4">
        {/* 1. Discount / Promo Code (Single clean input, matching Figma) */}
        <div className="flex flex-col gap-2">
          <label htmlFor="promo-code" className="text-sm font-medium text-ink">
            Discount code / Promo code
          </label>
          {promoCode ? (
            <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50/60 px-4 py-3 text-sm">
              <span className="font-medium text-green-800">
                Applied: {promoCode}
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
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handlePromoBlurOrSubmit();
              }}
              className="w-full"
            >
              <input
                id="promo-code"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                onBlur={handlePromoBlurOrSubmit}
                placeholder="code"
                disabled={isCartEmpty}
                className="h-14 w-full rounded-lg border border-[#A6ACC4] bg-white px-4 text-base text-ink placeholder:text-[#979797] focus:border-brand focus:outline-none disabled:bg-surface-muted transition-colors"
              />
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

        {/* 2. Bonus Card Number (Input with inline Apply button, matching Figma) */}
        <div className="flex flex-col gap-2">
          <label htmlFor="bonus-card" className="text-sm font-medium text-ink">
            Your bonus card number
          </label>
          {bonusCard ? (
            <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50/60 px-4 py-3 text-sm">
              <span className="font-medium text-green-800">
                Card: •••• {bonusCard.slice(-4)} (-$25)
              </span>
              <button
                type="button"
                onClick={removeBonus}
                className="text-xs font-semibold text-danger hover:underline"
              >
                Remove
              </button>
            </div>
          ) : (
            <form onSubmit={handleApplyBonus} className="relative flex items-center">
              <input
                id="bonus-card"
                type="text"
                value={bonusInput}
                onChange={(e) => setBonusInput(e.target.value)}
                placeholder="Enter Card Number"
                disabled={isCartEmpty || isApplyingBonus}
                className="h-14 w-full rounded-lg border border-[#A6ACC4] bg-white px-4 pr-24 text-base text-ink placeholder:text-[#979797] focus:border-brand focus:outline-none disabled:bg-surface-muted transition-colors"
              />
              <button
                type="submit"
                disabled={isCartEmpty || isApplyingBonus || !bonusInput.trim()}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 items-center justify-center rounded-md border border-[#1E202C] bg-white px-3 text-xs font-medium text-ink transition-all hover:bg-surface-pale active:scale-95 disabled:opacity-40"
              >
                {isApplyingBonus ? "..." : "Apply"}
              </button>
            </form>
          )}
          {bonusMessage && (
            <p
              className={`text-xs ${
                bonusMessage.isError ? "text-danger" : "text-green-600"
              }`}
            >
              {bonusMessage.text}
            </p>
          )}
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="flex flex-col gap-3 border-t border-border/30 pt-4 text-base">
        {/* Subtotal */}
        <div className="flex items-center justify-between text-ink">
          <span>Subtotal</span>
          <span className="font-medium text-[#1E202C]">
            ${subtotal.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </span>
        </div>

        {/* Estimated Tax */}
        <div className="flex items-center justify-between text-[#545454]">
          <span>Estimated Tax</span>
          <span className="text-[#1E202C]">${tax}</span>
        </div>

        {/* Estimated Shipping */}
        <div className="flex items-center justify-between text-[#545454]">
          <span>Estimated shipping &amp; Handling</span>
          <span className={shipping === 0 ? "font-semibold text-green-600" : "text-[#1E202C]"}>
            {shipping === 0 ? "Free" : `$${shipping}`}
          </span>
        </div>

        {/* Discount Row (if any) */}
        {discount > 0 && (
          <div className="flex items-center justify-between text-green-600 font-medium">
            <span>Discount</span>
            <span>-${discount}</span>
          </div>
        )}

        {/* Total Divider */}
        <div className="mt-2 flex items-center justify-between border-t border-border/60 pt-3">
          <span className="text-base font-bold text-ink">Total</span>
          <span className="text-lg font-bold text-ink">
            ${total.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </span>
        </div>
      </div>

      {/* Proceed to Checkout Action */}
      {isCartEmpty ? (
        <button
          type="button"
          disabled
          className="flex h-14 w-full cursor-not-allowed items-center justify-center rounded-lg bg-muted/40 text-base font-medium text-white shadow-xs opacity-60"
        >
          Cart is empty
        </button>
      ) : (
        <Link
          href={checkoutHref}
          className="flex h-14 w-full items-center justify-center rounded-lg bg-brand text-base font-medium text-white shadow-sm transition-all hover:bg-brand-strong hover:shadow active:scale-[0.99]"
        >
          Proceed to checkout
        </Link>
      )}
    </aside>
  );
}
