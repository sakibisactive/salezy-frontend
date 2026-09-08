"use client";

import { Icon } from "@/templates/first/components/ui/Icon";

export type PagerArrowDirection = "back" | "forward";

export interface PagerArrowProps {
  direction: PagerArrowDirection;

  label: string;
  disabled: boolean;
  onClick: () => void;
}

export function PagerArrow({
  direction,
  label,
  disabled,
  onClick,
}: PagerArrowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex size-12 items-center justify-center rounded-full transition-opacity hover:opacity-70 disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <Icon
        src={direction === "back" ? "/first/images/icons/chevron-circle-left.svg" : "/first/images/icons/chevron-circle-left.svg"}
        width={48}
        height={48}
        className={`size-12 ${direction === "forward" ? "-scale-x-100" : ""}`}
      />
    </button>
  );
}
