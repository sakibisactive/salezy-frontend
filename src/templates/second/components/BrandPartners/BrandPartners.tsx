import Image from "next/image";
import Link from "next/link";
import { getPartnersData } from "@/templates/second/lib/api/partners";
import type { PartnersData } from "@/templates/second/types/partners";
import { ArrowRightIcon } from "./icons";
import PartnerCarousel from "./PartnerCarousel";

interface BrandPartnersProps {
  data?: PartnersData;
  className?: string;
}

export default async function BrandPartners({ data, className = "" }: BrandPartnersProps) {
  const { badge, heading, ctaLabel, ctaHref, partners } = data ?? (await getPartnersData());

  return (
    <section
      className={`relative w-full overflow-hidden bg-[#08022f] px-4 py-12 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16 ${className}`.trim()}
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30">
        <Image
          src="/second/images/partners/integration-round.svg"
          alt=""
          width={1202}
          height={458}
          className="h-[458px] w-[1202px] max-w-none"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-6 text-center">
        {badge && (
          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white">
            {badge}
          </span>
        )}
        <h2 className="text-2xl font-bold text-white lg:text-[32px]">{heading}</h2>

        <PartnerCarousel partners={partners} />

        {/* Renders only when the backend supplies both a label and a target. */}
        {ctaLabel && ctaHref && (
          <Link
            href={ctaHref}
            className="flex items-center gap-2 rounded-full border border-white px-6 py-3 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#08022f]"
          >
            {ctaLabel}
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        )}
      </div>
    </section>
  );
}
