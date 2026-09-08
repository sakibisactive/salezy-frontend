import React from "react";
import Link from "next/link";

export interface SectionHeaderProps {
  heading?: string;
  title?: string;
  eyebrow?: string;
  subheading?: string;
  action?: React.ReactNode;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export default function SectionHeader({
  heading,
  title,
  eyebrow,
  subheading,
  action,
  actionLabel,
  actionHref,
  className = "",
}: SectionHeaderProps) {
  const resolvedHeading = heading ?? title ?? "";
  const renderAction = () => {
    if (action) return action;
    if (actionLabel && actionHref) {
      return (
        <Link
          href={actionHref}
          className="flex items-center justify-center rounded-lg border border-brand/40 bg-brand px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-strong"
        >
          {actionLabel}
        </Link>
      );
    }
    return null;
  };

  const actionNode = renderAction();

  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${className}`.trim()}
    >
      <div className="flex flex-col gap-[18px]">
        {eyebrow && (
          <div className="flex items-center gap-4">
            <span
              className="h-10 w-5 shrink-0 rounded bg-brand"
              aria-hidden="true"
            />
            <span className="text-lg leading-[27px] font-semibold text-brand">
              {eyebrow}
            </span>
          </div>
        )}
        <h2 className="text-2xl leading-[28.8px] font-bold text-ink uppercase">
          {resolvedHeading}
        </h2>
        {subheading && (
          <p className="text-sm text-subtle">{subheading}</p>
        )}
      </div>

      {actionNode && (
        <div className="flex shrink-0 items-center">{actionNode}</div>
      )}
    </div>
  );
}
