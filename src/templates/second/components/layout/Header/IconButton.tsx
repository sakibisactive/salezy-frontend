import type { ReactNode } from "react";
import Link from "next/link";

interface IconButtonProps {
  icon: ReactNode;
  label: string;
  count?: number;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function IconButton({
  icon,
  label,
  count,
  href,
  onClick,
  className = "",
}: IconButtonProps) {
  const commonClasses = `relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-brand-soft text-brand border border-brand/20 transition-all duration-200 hover:bg-brand hover:text-white shadow-2xs cursor-pointer ${className}`.trim();

  const badge =
    count !== undefined && count > 0 ? (
      <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white shadow-sm border-2 border-surface">
        {count}
      </span>
    ) : null;

  if (href) {
    return (
      <Link href={href} aria-label={label} className={commonClasses}>
        {icon}
        {badge}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={commonClasses}
    >
      {icon}
      {badge}
    </button>
  );
}
