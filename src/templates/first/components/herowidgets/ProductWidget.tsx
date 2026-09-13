import Image from "next/image";
import { CtaButton } from "@/templates/first/components/ui/CtaButton";
import type { HeroProduct } from '@/templates/first/types';
import { formatMoney } from "@/lib/format";

export interface ProductWidgetProps {
  product: HeroProduct;
}

export function ProductWidget({ product }: ProductWidgetProps) {
  return (
    <div className="flex w-full items-center justify-center overflow-hidden rounded-[5.455px] bg-surface-50 px-6 py-8 sm:py-[36.364px] sm:pr-[36.364px] sm:pl-[29.091px]">
      <div className="flex items-center gap-4 sm:gap-[18px]">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          width={product.image.width}
          height={product.image.height}
          sizes="146px"
          className="size-[110px] shrink-0 object-cover sm:size-[145.455px]"
        />

        <div className="flex min-w-0 flex-col items-start gap-[18.182px]">
          <div className="flex flex-col gap-[10.909px] font-semibold">
            <p className="text-lg text-ink-900 sm:w-[156.364px]">
              {product.title}
            </p>
            <p className="text-base text-brand-sky sm:w-[156.364px]">
              {product.pricePrefix ? `${product.pricePrefix} ` : ""}
              {formatMoney(product.price, { currency: product.currency, decimals: false })}
            </p>
          </div>
          <CtaButton
            href={product.cta.href}
            label={product.cta.label}
            variant="compact"
          />
        </div>
      </div>
    </div>
  );
}
