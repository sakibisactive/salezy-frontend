"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/templates/second/store/useCartStore";
import { useCheckoutStore } from "@/templates/second/store/useCheckoutStore";
import { mockPaymentOrderItems } from "@/templates/second/lib/mock/payment";
import { ReturnArrowIcon } from "@/templates/second/components/Checkout/icons";

interface PaymentOrderReviewProps {
  returnHref?: string;
  className?: string;
}

export default function PaymentOrderReview({
  returnHref = "/checkout",
  className = "",
}: PaymentOrderReviewProps) {
  const cartItems = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getShipping = useCartStore((state) => state.getShipping);
  const getTotalDiscount = useCartStore((state) => state.getTotalDiscount);

  const checkoutFormData = useCheckoutStore((state) => state.formData);

  // Use live cart items or fallback mock items
  const items =
    cartItems.length > 0
      ? cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: item.quantity,
        }))
      : mockPaymentOrderItems;

  const subtotal = cartItems.length > 0 ? getSubtotal() : 519.52;
  const shipping = cartItems.length > 0 ? getShipping() : 0;
  const discount = cartItems.length > 0 ? getTotalDiscount() : 0;
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  // Format delivery address summary
  let addressSummary = "1131 Dusty Townline, Jacksonville, TX 40322";
  if (checkoutFormData.address.trim()) {
    addressSummary = `${checkoutFormData.address}, ${checkoutFormData.upazilaThana ? `${checkoutFormData.upazilaThana}, ` : ""}${checkoutFormData.district}`;
  }

  return (
    <div className={`flex flex-col gap-6 w-full ${className}`}>
      {/* Review Card */}
      <div className="flex flex-col gap-6 rounded-xl border border-[#A6ACC4] bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <h2 className="text-xl sm:text-2xl font-bold text-ink">
          Order Summary
        </h2>

        {/* Compact Product Rows */}
        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-[#A6ACC4] bg-white p-3.5 transition-shadow hover:shadow-2xs"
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
                <span className="truncate text-sm font-semibold text-[#1E2022]">
                  {item.name}
                </span>
              </div>
              <span className="shrink-0 text-sm font-bold text-[#1E202C]">
                ${item.price.toLocaleString("en-US")}
              </span>
            </div>
          ))}
        </div>

        {/* Shipping Address Review */}
        <div className="flex flex-col gap-1 border-t border-[#E2E8F0] pt-4">
          <span className="text-xs sm:text-sm font-medium text-[#5B6178]">
            Address
          </span>
          <p className="text-sm sm:text-base font-semibold text-[#1E202C]">
            {addressSummary}
          </p>
        </div>

        {/* Shipment Method Review */}
        <div className="flex flex-col gap-1 border-t border-[#E2E8F0] pt-4">
          <span className="text-xs sm:text-sm font-medium text-[#5B6178]">
            Shipment method
          </span>
          <p className="text-sm sm:text-base font-semibold text-[#1E202C]">
            {shipping === 0 ? "Free" : "Standard Delivery"}
          </p>
        </div>

        {/* Itemized Bill Breakdown */}
        <div className="flex flex-col gap-3 border-t border-[#E2E8F0] pt-4 text-sm sm:text-base">
          {/* Subtotal */}
          <div className="flex items-center justify-between text-[#454A5F]">
            <span>Subtotal</span>
            <span className="font-medium text-[#303445]">
              ${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          {/* Discount */}
          <div className="flex items-center justify-between text-[#454A5F]">
            <span>Discount</span>
            <span className="font-medium text-[#303445]">
              -${discount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          {/* Shipment cost */}
          <div className="flex items-center justify-between text-[#454A5F]">
            <span>Shipment cost</span>
            <span className={`font-medium ${shipping === 0 ? "text-green-600 font-semibold" : "text-[#303445]"}`}>
              {shipping === 0
                ? "Free"
                : `$${shipping.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            </span>
          </div>

          {/* Divider Line */}
          <div className="border-t border-[#A6ACC4] pt-3 mt-1 flex items-center justify-between">
            <span className="text-base font-bold text-[#2D2D2D]">Grand Total</span>
            <span className="text-lg font-bold text-[#2D2D2D]">
              ${grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Return to Checkout Button */}
      <div>
        <Link
          href={returnHref}
          className="inline-flex h-12 items-center gap-2.5 rounded-lg border border-[#FF6900] bg-white px-6 text-sm font-semibold text-[#FF6900] transition-all hover:bg-[#FFF7ED] active:scale-95 shadow-2xs"
        >
          <ReturnArrowIcon className="h-4 w-4" />
          <span>Return to Checkout</span>
        </Link>
      </div>
    </div>
  );
}
