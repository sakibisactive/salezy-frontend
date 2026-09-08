"use client";

import Image from "next/image";
import { usePaymentStore } from "@/templates/second/store/usePaymentStore";

interface CreditCardPreviewProps {
  className?: string;
}

export default function CreditCardPreview({ className = "" }: CreditCardPreviewProps) {
  const cardData = usePaymentStore((state) => state.cardData);

  // Format display card number
  const rawNumber = cardData.cardNumber.replace(/\s+/g, "");
  let displayCardNumber = "3455 4562 7710 3507";
  if (rawNumber.length > 0) {
    const padded = rawNumber.padEnd(16, "•");
    displayCardNumber = padded.match(/.{1,4}/g)?.join(" ") || displayCardNumber;
  }

  const displayName = cardData.cardholderName.trim() || "John Carter";
  const displayExp = cardData.expDate.trim() || "02/30";

  return (
    <div
      aria-label="Credit Card Interactive Preview"
      className={`relative w-full aspect-[419/265] max-h-[265px] rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-7 flex flex-col justify-between select-none transition-transform hover:scale-[1.01] ${className}`}
      style={{
        background: "linear-gradient(135deg, #15074C 0%, #0D0D15 60%, #070707 100%)",
      }}
    >
      {/* Background Concentric Lines & Ambience */}
      <div className="pointer-events-none absolute inset-0 -z-0 opacity-20">
        <svg
          viewBox="0 0 419 265"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full object-cover"
        >
          <ellipse cx="280" cy="180" rx="155" ry="95" stroke="white" strokeWidth="1.2" />
          <ellipse cx="280" cy="180" rx="200" ry="120" stroke="white" strokeWidth="1.2" />
          <ellipse cx="280" cy="180" rx="245" ry="145" stroke="white" strokeWidth="1.2" />
        </svg>
      </div>

      {/* Background Noise Texture */}
      <div
        className="pointer-events-none absolute inset-0 -z-0 opacity-15 mix-blend-overlay"
        style={{
          backgroundImage: "url(/second/images/payment/card-noise.png)",
          backgroundSize: "cover",
        }}
      />

      {/* Top Row: Chip & Visa Logo */}
      <div className="relative z-10 flex items-center justify-between">
        {/* Chip */}
        <div className="relative h-8 w-11 sm:h-9 sm:w-12">
          <Image
            src="/second/icons/payment/chip.svg"
            alt="EMV Chip"
            width={48}
            height={36}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Visa Logo */}
        <div className="relative h-5 w-14 sm:h-6 sm:w-16">
          <Image
            src="/second/icons/payment/visa.svg"
            alt="Visa"
            width={64}
            height={24}
            className="h-full w-full object-contain brightness-0 invert"
          />
        </div>
      </div>

      {/* Middle Row: Card Number */}
      <div className="relative z-10 my-auto pt-2">
        <p className="font-mono text-lg sm:text-xl md:text-[22px] tracking-[0.18em] font-semibold text-[#F2F2F2] drop-shadow-sm">
          {displayCardNumber}
        </p>
      </div>

      {/* Bottom Row: Cardholder Name & Expiry */}
      <div className="relative z-10 flex items-end justify-between text-[#F2F2F2]">
        <div className="flex flex-col gap-0.5 max-w-[65%]">
          <span className="text-[9px] uppercase tracking-wider text-white/60 font-medium">
            Cardholder Name
          </span>
          <span className="truncate text-xs sm:text-sm font-semibold tracking-wide capitalize">
            {displayName}
          </span>
        </div>

        <div className="flex flex-col items-end gap-0.5">
          <span className="text-[9px] uppercase tracking-wider text-white/60 font-medium">
            Expires
          </span>
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider">
            {displayExp}
          </span>
        </div>
      </div>
    </div>
  );
}
