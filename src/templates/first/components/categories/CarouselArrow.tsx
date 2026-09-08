"use client";

import { Icon } from "@/templates/first/components/ui/Icon";

export type CarouselArrowDirection = "back" | "forward";

export interface CarouselArrowProps {
  direction: CarouselArrowDirection;

  label: string;
  disabled: boolean;
  onClick: () => void;
}

export function CarouselArrow({
  direction,
  label,
  disabled,
  onClick,
}: CarouselArrowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex size-8 items-center justify-center transition-opacity hover:opacity-70 disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <Icon
        src={
          direction === "back"
            ? "/first/images/icons/chevron-left.svg"
            : "/first/images/icons/chevron-right.svg"
        }
        width={10}
        height={18}
        className="size-8"
      />
    </button>
  );
}
