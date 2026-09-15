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
  const orderResult = usePaymentStore((state) => state.orderResult);

  const setMethod = usePaymentStore((state) => state.setMethod);
  const setCardField = usePaymentStore((state) => state.setCardField);
  const processPayment = usePaymentStore((state) => state.processPayment);
  const resetPayment = usePaymentStore((state) => state.reset);
  const clearCart = useCartStore((state) => state.clearCart);

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailureModal, setShowFailureModal] = useState(false);

  const handleCardNumberChange = (val: string) => {
    const digitsOnly = val.replace(/\D/g, "").slice(0, 19);
    const formatted = digitsOnly.match(/.{1,4}/g)?.join(" ") || digitsOnly;
    setCardField("cardNumber", formatted);
  };

  const handleExpDateChange = (val: string) => {
    const digitsOnly = val.replace(/\D/g, "").slice(0, 4);
    if (digitsOnly.length > 2) {
      setCardField("expDate", `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2)}`);
    } else {
      setCardField("expDate", digitsOnly);
    }
  };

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
        className={`flex flex-col gap-6 rounded-xl border border-border bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)] ${className}`}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-ink">
          Payment
        </h2>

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
                    ? "border border-brand bg-brand-wash text-brand shadow-xs"
                    : "border border-border bg-surface-pale text-subtle hover:bg-line-faint"
                }`}
              >
                {method.label}
              </button>
            );
          })}
        </div>

        {selectedMethod === "credit_card" ? (
          <div className="flex flex-col gap-5">
            <CreditCardPreview />

            <div className="flex flex-col gap-4 pt-2">
              <div className="flex flex-col gap-1.5">
                <input
                  type="text"
                  value={cardData.cardholderName}
                  onChange={(e) => setCardField("cardholderName", e.target.value)}
                  placeholder="Cardholder Name"
                  className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-ink-muted transition-colors focus:outline-none ${
                    errors.cardholderName
                      ? "border-danger ring-1 ring-danger/30"
                      : "border-border focus:border-brand"
                  }`}
                />
                {errors.cardholderName && (
                  <span className="text-xs font-medium text-danger">
                    {errors.cardholderName}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <input
                  type="text"
                  inputMode="numeric"
                  value={cardData.cardNumber}
                  onChange={(e) => handleCardNumberChange(e.target.value)}
                  placeholder="Card Number"
                  className={`h-14 w-full rounded-lg border bg-white px-4 font-mono text-base text-ink placeholder:text-ink-muted transition-colors focus:outline-none ${
                    errors.cardNumber
                      ? "border-danger ring-1 ring-danger/30"
                      : "border-border focus:border-brand"
                  }`}
                />
                {errors.cardNumber && (
                  <span className="text-xs font-medium text-danger">
                    {errors.cardNumber}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={cardData.expDate}
                    onChange={(e) => handleExpDateChange(e.target.value)}
                    placeholder="Exp.Date (MM/YY)"
                    className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-ink-muted transition-colors focus:outline-none ${
                      errors.expDate
                        ? "border-danger ring-1 ring-danger/30"
                        : "border-border focus:border-brand"
                    }`}
                  />
                  {errors.expDate && (
                    <span className="text-xs font-medium text-danger">
                      {errors.expDate}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={cardData.cvv}
                    onChange={(e) => handleCvvChange(e.target.value)}
                    placeholder="CVV"
                    className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-ink-muted transition-colors focus:outline-none ${
                      errors.cvv
                        ? "border-danger ring-1 ring-danger/30"
                        : "border-border focus:border-brand"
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

            <label className="flex items-center gap-3 pt-1 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={cardData.sameAsBilling}
                onChange={(e) => setCardField("sameAsBilling", e.target.checked)}
                className="sr-only"
              />
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded transition-colors ${
                  cardData.sameAsBilling ? "bg-brand" : "border border-border bg-white"
                }`}
              >
                {cardData.sameAsBilling && <CheckIcon className="h-4 w-4 text-white" />}
              </span>
              <span className="text-sm font-medium text-ink-graphite">
                Same as billing address
              </span>
            </label>
          </div>
        ) : (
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

        <div className="grid grid-cols-2 gap-4 pt-2">
          <Link
            href={backHref}
            className="flex h-14 items-center justify-center rounded-lg border border-brand bg-white text-base font-semibold text-brand transition-all hover:bg-brand-wash active:scale-[0.99]"
          >
            Back
          </Link>

          <button
            type="button"
            disabled={isProcessing}
            onClick={handlePayNow}
            className="flex h-14 items-center justify-center rounded-lg bg-brand text-base font-semibold text-white shadow-sm transition-all hover:bg-brand-strong hover:shadow active:scale-[0.99] disabled:opacity-60"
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

      {showSuccessModal && (
        <ModalPortal isOpen={showSuccessModal}>
          <SuccessfulPaymentCard
            onClose={handleFinish}
            homeHref="/"
            orderStatusHref="/payment/success"
          />
        </ModalPortal>
      )}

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
