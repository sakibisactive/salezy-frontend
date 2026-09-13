import Image from "next/image";
import { CtaButton } from "@/templates/first/components/ui/CtaButton";
import type { HeroPromo } from '@/templates/first/types';
import { formatMoney } from "@/lib/format";

export interface PromoWidgetProps {
  promo: HeroPromo;
}

export function PromoWidget({ promo }: PromoWidgetProps) {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-surface-50 xl:h-[469px]">
      <div className="flex h-full flex-col items-center justify-center gap-8 p-8 sm:p-10 lg:flex-row lg:items-end lg:gap-px xl:p-8 min-[1440px]:p-[49px]">
        <div className="flex w-full min-w-0 flex-col gap-10 lg:w-[359px] lg:gap-16">
          <div className="flex flex-col gap-[21px]">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1 lg:max-w-[323.636px]">

                <div className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-[1.818px] w-[21.818px] shrink-0 bg-brand"
                  />
                  <p className="text-sm font-medium text-brand">
                    {promo.caption}
                  </p>
                </div>
                <h2 className="text-h2 font-bold text-ink-title">
                  {promo.title}
                </h2>
              </div>
              <p className="text-lg text-ink-80">{promo.description}</p>
            </div>
            <CtaButton href={promo.cta.href} label={promo.cta.label} />
          </div>

          <div aria-hidden className="flex items-start gap-[7.273px]">
            {promo.slides.map((slide) => (
              <span
                key={slide.id}
                className={`size-[9.091px] shrink-0 rounded-full ${
                  slide.active ? "bg-ink-title" : "bg-ink-30"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative aspect-[334.727/371.818] w-full max-w-[334.727px] min-w-0 shrink-0 lg:w-[334.727px] xl:shrink">
          <div className="absolute inset-[0.24%_0.05%_0_0]">
            <Image
              src={promo.image.src}
              alt={promo.image.alt}
              fill
              sizes="(min-width: 1024px) 335px, 100vw"
              preload
              className="object-contain"
            />
          </div>

          <p className="absolute top-0 right-0 rounded-full border-[3.636px] border-surface bg-brand-sky pr-[19.091px] pl-[20.909px] text-xl leading-[90.909px] font-semibold whitespace-nowrap text-white">
            {promo.pricePrefix ? `${promo.pricePrefix} ` : ""}
              {formatMoney(promo.price, { currency: promo.currency, decimals: false })}
          </p>
        </div>
      </div>
    </div>
  );
}
