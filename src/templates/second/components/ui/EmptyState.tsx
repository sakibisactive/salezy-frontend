import React from "react";
import Link from "next/link";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  variant?: "dashed" | "card" | "plain";
  className?: string;
}

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  variant = "dashed",
  className = "",
}: EmptyStateProps) {
  const getContainerStyle = () => {
    switch (variant) {
      case "card":
        return "flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-border/40 bg-surface p-8 sm:p-12 text-center";
      case "plain":
        return "flex flex-col items-center justify-center py-10 text-center";
      case "dashed":
      default:
        return "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/70 bg-surface-soft p-8 sm:p-12 text-center";
    }
  };

  const hasActions = Boolean(
    (actionLabel && (actionHref || onAction)) ||
      (secondaryActionLabel && onSecondaryAction)
  );

  return (
    <div className={`${getContainerStyle()} ${className}`} role="status">
      {icon && (
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface-pale mb-4">
          {icon}
        </div>
      )}

      <h3 className="text-lg sm:text-xl font-bold text-ink">{title}</h3>

      {description && (
        <p className="mt-1 max-w-sm text-sm text-subtle">{description}</p>
      )}

      {hasActions && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {actionLabel && actionHref && (
            <Link
              href={actionHref}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-brand px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-strong active:scale-95"
            >
              {actionLabel}
            </Link>
          )}

          {actionLabel && !actionHref && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-brand px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-strong active:scale-95"
            >
              {actionLabel}
            </button>
          )}

          {secondaryActionLabel && onSecondaryAction && (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-white px-5 text-sm font-medium text-ink transition-all hover:bg-surface-pale active:scale-95"
            >
              {secondaryActionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
