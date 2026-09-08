"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePaymentStore } from "@/templates/second/store/usePaymentStore";
import { useCartStore } from "@/templates/second/store/useCartStore";
import type { PaymentMethodType } from "@/templates/second/types/payment";
import CreditCardPreview from "./CreditCardPreview";
import { CheckIcon } from "@/templates/second/components/Checkout/icons";
import SuccessfulPaymentCard from "@/templates/second/components/PaymentResult/SuccessfulPaymentCard";
import FailedPaymentCard from "@/templates/second/components/PaymentResult/FailedPaymentCard";
import ModalPortal from "@/templates/second/components/ui/ModalPortal";

interface PaymentFormProps {
  backHref?: string;
  className?: string;
}

export default function PaymentForm({
  backHref = "/checkout",
  className = "",
}: PaymentFormProps) {
  const router = useRouter();

  const selectedMethod = usePaymentStore((state) => state.selectedMethod);
  const cardData = usePaymentStore((state) => state.cardData);
  const errors = usePaymentStore((state) => state.errors);
  const isProcessing = usePaymentStore((state) => state.isProcessing);
  const isSuccess = usePaymentStore((state) => state.isSuccess);
  const orderResult = usePaymentStore((state) => state.orderResult);

  const setMethod = usePaymentStore((state) => state.setMethod);
  const setCardField = usePaymentStore((state) => state.setCardField);
  const processPayment = usePaymentStore((state) => state.processPayment);
  const resetPayment = usePaymentStore((state) => state.reset);
  const clearCart = useCartStore((state) => state.clearCart);

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailureModal, setShowFailureModal] = useState(false);

  // Auto-format card number with spaces (XXXX XXXX XXXX XXXX)
  const handleCardNumberChange = (val: string) => {
    const digitsOnly = val.replace(/\D/g, "").slice(0, 19);
    const formatted = digitsOnly.match(/.{1,4}/g)?.join(" ") || digitsOnly;
    setCardField("cardNumber", formatted);
  };

  // Auto-format expiration date (MM/YY)
  const handleExpDateChange = (val: string) => {
    const digitsOnly = val.replace(/\D/g, "").slice(0, 4);
    if (digitsOnly.length > 2) {
      setCardField("expDate", `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2)}`);
    } else {
      setCardField("expDate", digitsOnly);
    }
  };

  // CVV digits only (3-4 digits)
  const handleCvvChange = (val: string) => {
    const digitsOnly = val.replace(/\D/g, "").slice(0, 4);
    setCardField("cvv", digitsOnly);
  };

  const handlePayNow = async () => {
    setShowFailureModal(false);
    setShowSuccessModal(false);
    const currentSubtotal = useCartStore.getState().getSubtotal();
    const currentDiscount = useCartStore.getState().getTotalDiscount();
    const currentShipping = useCartStore.getState().getShipping();
    const currentTotal = Math.max(0, currentSubtotal - currentDiscount + currentShipping);

    const success = await processPayment("SLZ-ORDER", currentTotal);
    if (success) {
      clearCart();
      setShowSuccessModal(true);
    } else {
      // If validation passed but payment failed
      if (orderResult?.success === false || usePaymentStore.getState().orderResult?.success === false) {
        setShowFailureModal(true);
      }
    }
  };

  const handleFinish = () => {
    setShowSuccessModal(false);
    setShowFailureModal(false);
    resetPayment();
    router.push("/");
  };

  return (
    <>
      <aside
        aria-label="Payment Form"
        className={`flex flex-col gap-6 rounded-xl border border-[#A6ACC4] bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)] ${className}`}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-ink">
          Payment
        </h2>

        {/* Payment Method Selector Tabs */}
        <div className="flex flex-wrap items-center gap-3">
          {(
            [
              { id: "credit_card", label: "Credit Card" },
              { id: "paypal", label: "PayPal" },
              { id: "paypal_credit", label: "PayPal Credit" },
            ] as Array<{ id: PaymentMethodType; label: string }>
          ).map((method) => {
            const isActive = selectedMethod === method.id;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => setMethod(method.id)}
                className={`h-10 rounded-lg px-4 text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? "border border-[#FF6900] bg-[#FFF7ED] text-[#FF6900] shadow-xs"
                    : "border border-[#A6ACC4] bg-[#F0F2F6] text-[#454A5F] hover:bg-[#E2E8F0]"
                }`}
              >
                {method.label}
              </button>
            );
          })}
        </div>

        {/* Selected Method Details */}
        {selectedMethod === "credit_card" ? (
          <div className="flex flex-col gap-5">
            {/* Interactive Luxury Credit Card Preview */}
            <CreditCardPreview />

            {/* Form Fields */}
            <div className="flex flex-col gap-4 pt-2">
              {/* Cardholder Name */}
              <div className="flex flex-col gap-1.5">
                <input
                  type="text"
                  value={cardData.cardholderName}
                  onChange={(e) => setCardField("cardholderName", e.target.value)}
                  placeholder="Cardholder Name"
                  className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-[#727891] transition-colors focus:outline-none ${
                    errors.cardholderName
                      ? "border-danger ring-1 ring-danger/30"
                      : "border-[#A6ACC4] focus:border-brand"
                  }`}
                />
                {errors.cardholderName && (
                  <span className="text-xs font-medium text-danger">
                    {errors.cardholderName}
                  </span>
                )}
              </div>

              {/* Card Number */}
              <div className="flex flex-col gap-1.5">
                <input
                  type="text"
                  inputMode="numeric"
                  value={cardData.cardNumber}
                  onChange={(e) => handleCardNumberChange(e.target.value)}
                  placeholder="Card Number"
                  className={`h-14 w-full rounded-lg border bg-white px-4 font-mono text-base text-ink placeholder:text-[#727891] transition-colors focus:outline-none ${
                    errors.cardNumber
                      ? "border-danger ring-1 ring-danger/30"
                      : "border-[#A6ACC4] focus:border-brand"
                  }`}
                />
                {errors.cardNumber && (
                  <span className="text-xs font-medium text-danger">
                    {errors.cardNumber}
                  </span>
                )}
              </div>

              {/* Row with Exp.Date & CVV */}
              <div className="grid grid-cols-2 gap-4">
                {/* Exp Date */}
                <div className="flex flex-col gap-1.5">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={cardData.expDate}
                    onChange={(e) => handleExpDateChange(e.target.value)}
                    placeholder="Exp.Date (MM/YY)"
                    className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-[#727891] transition-colors focus:outline-none ${
                      errors.expDate
                        ? "border-danger ring-1 ring-danger/30"
                        : "border-[#A6ACC4] focus:border-brand"
                    }`}
                  />
                  {errors.expDate && (
                    <span className="text-xs font-medium text-danger">
                      {errors.expDate}
                    </span>
                  )}
                </div>

                {/* CVV */}
                <div className="flex flex-col gap-1.5">
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={cardData.cvv}
                    onChange={(e) => handleCvvChange(e.target.value)}
                    placeholder="CVV"
                    className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-[#727891] transition-colors focus:outline-none ${
                      errors.cvv
                        ? "border-danger ring-1 ring-danger/30"
                        : "border-[#A6ACC4] focus:border-brand"
                    }`}
                  />
                  {errors.cvv && (
                    <span className="text-xs font-medium text-danger">
                      {errors.cvv}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Checkbox: Same as billing address */}
            <label className="flex items-center gap-3 pt-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={cardData.sameAsBilling}
                onChange={(e) => setCardField("sameAsBilling", e.target.checked)}
                className="sr-only"
              />
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded transition-colors ${
                  cardData.sameAsBilling ? "bg-[#FF6900]" : "border border-[#A6ACC4] bg-white"
                }`}
              >
                {cardData.sameAsBilling && <CheckIcon className="h-4 w-4 text-white" />}
              </span>
              <span className="text-sm font-medium text-[#2D2D2D]">
                Same as billing address
              </span>
            </label>
          </div>
        ) : (
          /* PayPal / PayPal Credit Alternative Screen */
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface-soft p-8 text-center">
            <p className="text-sm font-medium text-ink">
              You will be redirected to{" "}
              <strong className="text-brand">
                {selectedMethod === "paypal" ? "PayPal" : "PayPal Credit"}
              </strong>{" "}
              to complete your transaction securely.
            </p>
          </div>
        )}

        {/* Action Buttons Row */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          {/* Back Button */}
          <Link
            href={backHref}
            className="flex h-14 items-center justify-center rounded-lg border border-[#FF6900] bg-white text-base font-semibold text-[#FF6900] transition-all hover:bg-[#FFF7ED] active:scale-[0.99]"
          >
            Back
          </Link>

          {/* Continue to Pay Button */}
          <button
            type="button"
            disabled={isProcessing}
            onClick={handlePayNow}
            className="flex h-14 items-center justify-center rounded-lg bg-[#FF6900] text-base font-semibold text-white shadow-sm transition-all hover:bg-[#F54900] hover:shadow active:scale-[0.99] disabled:opacity-60"
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Processing...</span>
              </span>
            ) : (
              "Continue to pay"
            )}
          </button>
        </div>
      </aside>

      {/* Exact Figma Successful Payment Modal */}
      {showSuccessModal && (
        <ModalPortal isOpen={showSuccessModal}>
          <SuccessfulPaymentCard
            onClose={handleFinish}
            homeHref="/"
            orderStatusHref="/payment/success"
          />
        </ModalPortal>
      )}

      {/* Exact Figma Payment Failed Modal */}
      {showFailureModal && (
        <ModalPortal isOpen={showFailureModal}>
          <FailedPaymentCard
            onClose={() => setShowFailureModal(false)}
            homeHref="/"
            retryHref="/payment"
          />
        </ModalPortal>
      )}
    </>
  );
}
