import Image from "next/image";
import { CtaButton } from "@/templates/first/components/ui/CtaButton";
import type { HeroDeal } from '@/templates/first/types';

export interface DealWidgetProps {
  deal: HeroDeal;
}

export function DealWidget({ deal }: DealWidgetProps) {
  return (
    <div className="relative h-[225.455px] w-full overflow-hidden rounded-xl bg-ink-black">
      <div className="absolute inset-[18.63%_-14.83%_-44.44%_41.25%]">
        <Image
          src={deal.image.src}
          alt={deal.image.alt}
          fill
          sizes="(min-width: 1280px) 284px, 60vw"
          className="object-cover"
        />
      </div>

      <p className="absolute top-[21.82px] right-[21.82px] flex h-[36.364px] w-[92.727px] items-center justify-center rounded px-[14px] py-[7px] text-xs font-semibold whitespace-nowrap bg-warning-light text-ink-contrast">
        {deal.badge}
      </p>

      <div className="absolute top-1/2 left-[36.36px] flex -translate-y-1/2 flex-col items-start gap-[16.364px]">
        <div className="flex flex-col gap-[4.545px]">
          <p className="w-[145.455px] text-sm font-medium text-warning">
            {deal.label}
          </p>
          <p className="w-[145.455px] text-lg font-semibold text-white">
            {deal.title}
          </p>
        </div>
        <CtaButton
          href={deal.cta.href}
          label={deal.cta.label}
          variant="compact"
        />
      </div>
    </div>
  );
}
