"use client";

import Link from "next/link";
import { checkoutSteps as defaultSteps } from "@/templates/second/lib/mock/cart";
import type { CheckoutStep } from "@/templates/second/types/cart";
import { StepCartIcon, StepCheckoutIcon, StepPaymentIcon } from "./icons";

interface StepProgressProps {
  currentStepId?: string;
  steps?: CheckoutStep[];
  className?: string;
}

export default function StepProgress({
  currentStepId = "step-cart",
  steps = defaultSteps,
  className = "",
}: StepProgressProps) {
  const activeIndex = steps.findIndex(
    (s) => s.id === currentStepId || s.iconName === currentStepId
  );
  const currentIndex = activeIndex === -1 ? 0 : activeIndex;

  // Exact progress percentages:
  // Step 0 (Cart): 25% (half-step to checkout matching Figma Line 139)
  // Step 1 (Checkout): 62.5% (full to checkout + half to payment)
  // Step 2 (Payment): 100%
  const progressPercent =
    currentIndex === 0 ? 25 : currentIndex === 1 ? 62.5 : 100;

  const getStepIcon = (iconName: CheckoutStep["iconName"], isCurrent: boolean, isCompleted: boolean) => {
    const isActive = isCurrent || isCompleted;
    const iconClass = isActive ? "text-[#FF6900] w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300" : "text-[#1E202C] w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300";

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
            className="h-full bg-[#FF6900] transition-all duration-700 ease-in-out relative shadow-[0_0_6px_rgba(255,105,0,0.6)]"
            style={{ width: `${progressPercent}%` }}
          >
            {/* Animated Glow Pulse at the head of the progress line */}
            <span className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-[#FF6900] animate-ping opacity-75" />
          </div>
        </div>

        {/* Step Items */}
        {steps.map((step, index) => {
          const isCurrent = index === currentIndex;
          const isCompleted = index < currentIndex;
          const isActive = isCurrent || isCompleted;

          const circleClasses = isActive
            ? "bg-[#FFF7ED] border-[1.5px] border-[#FF6900] shadow-[0_2px_8px_rgba(255,105,0,0.2)]"
            : "bg-[#F0F2F6] border-[1.5px] border-[#1E202C]";

          const labelClasses = isActive
            ? "text-[#FF6900] font-semibold text-xs sm:text-sm"
            : "text-[#1E202C] font-medium text-xs sm:text-sm";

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
