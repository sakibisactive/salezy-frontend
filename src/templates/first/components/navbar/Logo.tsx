import Link from "next/link";
import { Icon } from "@/templates/first/components/ui/Icon";
import { SITE_NAME } from "@/templates/first/lib/constants";

export type LogoVariant = "default" | "light";

export interface LogoProps {

  variant?: LogoVariant;
  className?: string;
}

export function Logo({ variant = "default", className }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      aria-label={`${SITE_NAME} home`}
      className={`flex shrink-0 items-center gap-[3.91px] pl-1 ${className ?? ""}`}
    >
      <Icon
        src={isLight ? "/first/images/icons/logo-mark-light.svg" : "/first/images/icons/logo-mark.svg"}
        width={24.848}
        height={28.765}
        className="h-[28.765px] w-[24.848px]"
      />
      <span
        className={`font-logo text-[22.95px] tracking-[1.377px] uppercase ${
          isLight ? "text-white" : "text-brand-deep"
        }`}
      >
        {SITE_NAME}
      </span>
    </Link>
  );
}
