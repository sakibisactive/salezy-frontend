import React from "react";

export type BadgeVariant =
  | "success"
  | "warning"
  | "info"
  | "danger"
  | "brand"
  | "neutral";

export type OrderOrStockStatus =
  | "Delivered"
  | "Processing"
  | "Shipped"
  | "Cancelled"
  | "In Stock"
  | "Out of Stock";

export interface BadgeProps {
  children?: React.ReactNode;
  status?: OrderOrStockStatus | string;
  variant?: BadgeVariant;
  size?: "xs" | "sm" | "md";
  dot?: boolean;
  pulseDot?: boolean;
  pill?: boolean;
  className?: string;
}

const STATUS_CONFIG: Record<
  string,
  {
    variant: BadgeVariant;
    dot: boolean;
    pulseDot: boolean;
    label: string;
  }
> = {
  Delivered: {
    variant: "success",
    dot: true,
    pulseDot: false,
    label: "Delivered",
  },
  Processing: {
    variant: "warning",
    dot: true,
    pulseDot: true,
    label: "Processing",
  },
  Shipped: {
    variant: "info",
    dot: true,
    pulseDot: false,
    label: "Shipped",
  },
  Cancelled: {
    variant: "danger",
    dot: true,
    pulseDot: false,
    label: "Cancelled",
  },
  "In Stock": {
    variant: "success",
    dot: false,
    pulseDot: false,
    label: "In Stock",
  },
  "Out of Stock": {
    variant: "danger",
    dot: false,
    pulseDot: false,
    label: "Out of Stock",
  },
};

const VARIANT_STYLES: Record<
  BadgeVariant,
  { container: string; dot: string }
> = {
  success: {
    container: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    dot: "bg-emerald-600",
  },
  warning: {
    container: "bg-amber-50 text-amber-700 border border-amber-200",
    dot: "bg-amber-600",
  },
  info: {
    container: "bg-blue-50 text-blue-700 border border-blue-200",
    dot: "bg-blue-600",
  },
  danger: {
    container: "bg-red-50 text-red-700 border border-red-200",
    dot: "bg-red-600",
  },
  brand: {
    container: "bg-brand-soft text-brand border border-brand/20",
    dot: "bg-brand",
  },
  neutral: {
    container: "bg-surface-alt text-ink border border-border/40",
    dot: "bg-muted",
  },
};

const SIZE_STYLES = {
  xs: "px-2.5 py-0.5 text-xs",
  sm: "px-3 py-1 text-xs font-bold",
  md: "px-3.5 py-1.5 text-sm font-semibold",
};

export default function Badge({
  children,
  status,
  variant,
  size = "sm",
  dot,
  pulseDot,
  pill = true,
  className = "",
}: BadgeProps) {
  // Resolve status defaults
  const statusConfig = status ? STATUS_CONFIG[status] : undefined;

  const resolvedVariant =
    variant ?? statusConfig?.variant ?? "neutral";
  const resolvedDot =
    dot !== undefined ? dot : statusConfig ? statusConfig.dot : false;
  const resolvedPulseDot =
    pulseDot !== undefined
      ? pulseDot
      : statusConfig
      ? statusConfig.pulseDot
      : false;
  const resolvedContent = children ?? statusConfig?.label ?? status;

  const variantStyle = VARIANT_STYLES[resolvedVariant];
  const sizeStyle = SIZE_STYLES[size];
  const shapeStyle = pill ? "rounded-full" : "rounded-md";

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${shapeStyle} ${sizeStyle} ${variantStyle.container} ${className}`}
    >
      {resolvedDot && (
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${variantStyle.dot} ${
            resolvedPulseDot ? "animate-pulse" : ""
          }`}
          aria-hidden="true"
        />
      )}
      <span>{resolvedContent}</span>
    </span>
  );
}

export { Badge as StatusBadge };
