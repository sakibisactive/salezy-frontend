"use client";

import Link from "next/link";
import Image from "next/image";
import type { PaymentFailedData } from "@/templates/second/types/payment-failed";

interface FailedPaymentCardProps {
  initialData?: PaymentFailedData;
  onClose?: () => void;
  homeHref?: string;
  retryHref?: string;
  className?: string;
}

export default function FailedPaymentCard({
  initialData,
  onClose,
  homeHref = "/",
  retryHref = "/payment",
  className = "",
}: FailedPaymentCardProps) {
  const title = initialData?.title || "Payment Failed";
  const message =
    initialData?.message ||
    "Unfortunately we have an issue with your payment, try again later.";
  const finalRetryHref = initialData?.retryHref || retryHref;

  return (
    <div
      aria-label="Payment Failed Modal"
      className={`relative w-full max-w-[442px] rounded-3xl border border-[#ECECEC] bg-white p-7 sm:p-9 shadow-2xl flex flex-col items-center gap-6 text-center animate-scale-up ${className}`}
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

      {/* Center 120px Red Cross Circle Icon (Frame 26086748 in Figma) */}
      <div className="relative flex h-[120px] w-[120px] items-center justify-center rounded-full bg-white p-2">
        <Image
          src="/second/icons/payment/failed-circle.svg"
          alt="Payment Failed"
          width={120}
          height={120}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Heading: Payment Failed */}
      <h2 className="text-2xl sm:text-[28px] font-bold text-[#C91433] tracking-tight">
        {title}
      </h2>

      {/* Description / Reason text */}
      <p className="max-w-[394px] text-sm sm:text-base text-[#505050] leading-relaxed">
        {message}
      </p>

      {/* Try Again CTA Button (187x48px, bg #FF6900 in Figma) */}
      <Link
        href={finalRetryHref}
        className="flex h-12 w-full max-w-[187px] items-center justify-center gap-2 rounded-lg bg-[#FF6900] px-5 text-sm sm:text-base font-semibold text-white shadow-sm transition-all hover:bg-[#F54900] hover:shadow active:scale-95"
      >
        <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <span>Try again</span>
      </Link>
    </div>
  );
}
