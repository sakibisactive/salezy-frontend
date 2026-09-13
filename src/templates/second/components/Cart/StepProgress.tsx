"use client";

import Link from "next/link";
import type { CheckoutStep } from "@/templates/second/types/cart";
import { StepCartIcon, StepCheckoutIcon, StepPaymentIcon } from "./icons";

interface StepProgressProps {
  currentStepId?: string;
  /** Supplied by the page from the API bridge. */
  steps: CheckoutStep[];
  className?: string;
}

export default function StepProgress({
  currentStepId = "step-cart",
  steps,
  className = "",
}: StepProgressProps) {
  const activeIndex = steps.findIndex(
    (s) => s.id === currentStepId || s.iconName === currentStepId
  );
  const currentIndex = activeIndex === -1 ? 0 : activeIndex;

  // Fill to the middle of the active step, so the bar scales to any step count
  // instead of assuming exactly three.
  const progressPercent =
    steps.length <= 1 ? 100 : ((currentIndex + 0.5) / steps.length) * 100;

  const getStepIcon = (iconName: CheckoutStep["iconName"], isCurrent: boolean, isCompleted: boolean) => {
    const isActive = isCurrent || isCompleted;
    const iconClass = isActive ? "text-brand w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300" : "text-ink w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300";

    switch (iconName) {
      case "cart":
        return <StepCartIcon className={iconClass} />;
      case "checkout":
        return <StepCheckoutIcon className={iconClass} />;
      case "payment":
        return <StepPaymentIcon className={iconClass} />;
      default:
        return <StepCartIcon className={iconClass} />;
    }
  };

  return (
    <section
      aria-label="Checkout Progress"
      className={`w-full bg-surface pt-6 pb-4 sm:pt-8 sm:pb-6 ${className}`}
    >
      <div className="relative mx-auto flex w-full max-w-[612px] items-center justify-between px-4 sm:px-8">
        {/* Full Base Background Line (Connecting step centers) */}
        <div
          className="absolute top-[34px] sm:top-[37px] left-12 right-12 h-[2px] bg-[#C1C7DE] -z-0 pointer-events-none"
          aria-hidden="true"
        >
          {/* Animated Orange Progress Line */}
          <div
            className="h-full bg-brand transition-all duration-700 ease-in-out relative shadow-[0_0_6px_rgba(255,105,0,0.6)]"
            style={{ width: `${progressPercent}%` }}
          >
            {/* Animated Glow Pulse at the head of the progress line */}
            <span className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-brand animate-ping opacity-75" />
          </div>
        </div>

        {/* Step Items */}
        {steps.map((step, index) => {
          const isCurrent = index === currentIndex;
          const isCompleted = index < currentIndex;
          const isActive = isCurrent || isCompleted;

          const circleClasses = isActive
            ? "bg-brand-wash border-[1.5px] border-brand shadow-[0_2px_8px_rgba(255,105,0,0.2)]"
            : "bg-surface-pale border-[1.5px] border-ink";

          const labelClasses = isActive
            ? "text-brand font-semibold text-xs sm:text-sm"
            : "text-ink font-medium text-xs sm:text-sm";

          return (
            <div key={step.id} className="z-10 flex flex-col items-center gap-2">
              <Link
                href={step.href}
                className={`flex h-16 w-16 sm:h-[74px] sm:w-[74px] items-center justify-center rounded-full transition-all duration-300 hover:scale-105 ${circleClasses}`}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={`${step.label} step`}
              >
                {getStepIcon(step.iconName, isCurrent, isCompleted)}
              </Link>

              <span className={`capitalize tracking-wide transition-colors ${labelClasses}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
