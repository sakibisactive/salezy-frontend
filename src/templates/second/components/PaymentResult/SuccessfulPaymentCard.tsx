"use client";

import Link from "next/link";
import Image from "next/image";
import type { SuccessfulPaymentData } from "@/templates/second/types/payment-result";
import { usePaymentStore } from "@/templates/second/store/usePaymentStore";
import { useCheckoutStore } from "@/templates/second/store/useCheckoutStore";
import { useCartStore } from "@/templates/second/store/useCartStore";

interface SuccessfulPaymentCardProps {
  initialReceipt?: SuccessfulPaymentData;
  onClose?: () => void;
  homeHref?: string;
  orderStatusHref?: string;
  className?: string;
}

export default function SuccessfulPaymentCard({
  initialReceipt,
  onClose,
  homeHref = "/",
  orderStatusHref = "/my-account",
  className = "",
}: SuccessfulPaymentCardProps) {
  // Read dynamic store states
  const paymentOrderResult = usePaymentStore((state) => state.orderResult);
  const selectedPaymentMethod = usePaymentStore((state) => state.selectedMethod);
  const checkoutFormData = useCheckoutStore((state) => state.formData);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getShipping = useCartStore((state) => state.getShipping);
  const getTotalDiscount = useCartStore((state) => state.getTotalDiscount);

  // Dynamic values or fallback to Figma defaults
  const paymentType =
    selectedPaymentMethod === "credit_card"
      ? "Credit Card"
      : selectedPaymentMethod === "paypal"
      ? "PayPal"
      : selectedPaymentMethod === "paypal_credit"
      ? "PayPal Credit"
      : initialReceipt?.paymentType || "Net Banking";

  const phoneNumber =
    checkoutFormData.mobile.trim() || initialReceipt?.phoneNumber || "+12345678910";

  const email =
    checkoutFormData.email?.trim() || initialReceipt?.email || "JimmySmith1996@gmail.com";

  const transactionId =
    paymentOrderResult?.transactionId || initialReceipt?.transactionId || "2345678910";

  const calculatedTotal = Math.max(0, getSubtotal() - getTotalDiscount() + getShipping());
  const amountPaid =
    paymentOrderResult?.amountPaid !== undefined && paymentOrderResult.amountPaid > 0
      ? paymentOrderResult.amountPaid
      : calculatedTotal > 0
      ? calculatedTotal
      : initialReceipt?.amountPaid || 543.02;

  const formattedAmount = `$${amountPaid.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  return (
    <div
      aria-label="Payment Receipt Modal"
      className={`relative w-full max-w-[442px] rounded-3xl border border-[#ECECEC] bg-white p-6 sm:p-8 shadow-2xl flex flex-col items-center gap-6 text-center animate-scale-up ${className}`}
    >
      {/* Top Right Red Close Circle Button */}
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 p-1 text-danger transition-transform hover:scale-110 active:scale-95"
        >
          <Image
            src="/second/icons/payment/close-circle.svg"
            alt="Close"
            width={24}
            height={24}
            className="h-6 w-6"
          />
        </button>
      ) : (
        <Link
          href={homeHref}
          aria-label="Close"
          className="absolute top-5 right-5 p-1 text-danger transition-transform hover:scale-110 active:scale-95"
        >
          <Image
            src="/second/icons/payment/close-circle.svg"
            alt="Close"
            width={24}
            height={24}
            className="h-6 w-6"
          />
        </Link>
      )}

      {/* Center 120px Green Tick Circle Icon (Frame 26086748 in Figma) */}
      <div className="relative flex h-[120px] w-[120px] items-center justify-center rounded-full border border-[#7BF1A8] bg-white p-2 shadow-xs">
        <Image
          src="/second/icons/payment/tick-circle.svg"
          alt="Payment Success"
          width={108}
          height={108}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Heading: Successful Payment */}
      <h2 className="text-2xl sm:text-[28px] font-bold text-[#038100] tracking-tight">
        Successful Payment
      </h2>

      {/* Itemized Receipt Table (Frame 26086754 in Figma) */}
      <div className="flex w-full max-w-[394px] flex-col gap-3 text-left text-sm sm:text-base">
        {/* Row 1: Payment type */}
        <div className="flex items-center justify-between">
          <span className="text-[#717171]">Payment type</span>
          <span className="font-medium text-[#505050]">{paymentType}</span>
        </div>

        {/* Row 2: Phone number */}
        <div className="flex items-center justify-between">
          <span className="text-[#717171]">Phone number</span>
          <span className="font-medium text-[#505050]">{phoneNumber}</span>
        </div>

        {/* Row 3: Email */}
        <div className="flex items-center justify-between gap-2 overflow-hidden">
          <span className="text-[#717171] shrink-0">Email</span>
          <span className="font-medium text-[#505050] truncate">{email}</span>
        </div>

        {/* Row 4: Transaction id */}
        <div className="flex items-center justify-between">
          <span className="text-[#717171]">Transaction id</span>
          <span className="font-mono font-medium text-[#505050]">{transactionId}</span>
        </div>

        {/* Row 5: Amount Paid */}
        <div className="flex items-center justify-between border-t border-[#ECECEC] pt-3 mt-1">
          <span className="text-[#717171]">Amount Paid</span>
          <span className="font-semibold text-[#717171]">{formattedAmount}</span>
        </div>
      </div>

      {/* Order Status CTA Button (Button in Figma: 187x48, bg #FF6900) */}
      <Link
        href={orderStatusHref}
        className="flex h-12 w-full max-w-[187px] items-center justify-center gap-2 rounded-lg bg-[#FF6900] px-5 text-sm sm:text-base font-semibold text-white shadow-sm transition-all hover:bg-[#F54900] hover:shadow active:scale-95"
      >
        <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <span>Order Status</span>
      </Link>
    </div>
  );
}
