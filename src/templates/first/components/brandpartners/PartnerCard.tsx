import Image from "next/image";
import Link from "next/link";
import type { Partner } from '@/templates/first/types';

export interface PartnerCardProps {
  partner: Partner;
}

export function PartnerCard({ partner }: PartnerCardProps) {
  return (
    <Link
      href={partner.href}
      aria-label={partner.name}
      className="flex w-full items-center justify-center rounded-xl border border-brand/40 bg-surface p-3 shadow-card transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <span className="flex h-[64.176px] w-full items-center justify-center">
        <Image
          src={partner.logo.src}
          alt=""
          width={partner.logo.width}
          height={partner.logo.height}
          sizes="114px"
          className="h-[60px] w-full max-w-[114px] object-contain"
        />
      </span>
    </Link>
  );
}
