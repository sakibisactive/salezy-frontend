import Link from "next/link";
import { Icon } from "@/templates/first/components/ui/Icon";

export type CtaButtonVariant = "primary" | "compact";

export interface CtaButtonProps {
  href: string;
  label: string;

  variant?: CtaButtonVariant;
  className?: string;
}

export function CtaButton({
  href,
  label,
  variant = "primary",
  className,
}: CtaButtonProps) {
  const isCompact = variant === "compact";

  return (
    <Link
      href={href}
      className={`flex shrink-0 items-center justify-center bg-brand font-semibold whitespace-nowrap text-white transition-opacity hover:opacity-90 ${
        isCompact
          ? "h-[42px] w-[134px] gap-2 rounded-md px-6 py-3 text-xs"
          : "w-42 rounded-lg px-8 py-4 text-base"
      } ${className ?? ""}`}
    >
      {label}
      {isCompact && (
        <Icon
          src="/first/images/icons/arrow-right.svg"
          width={18}
          height={18}
          className="size-[18px]"
        />
      )}
    </Link>
  );
}
