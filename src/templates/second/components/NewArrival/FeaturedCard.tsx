import Image from "next/image";
import Link from "next/link";
import type { FeaturedProduct, FeaturedProductSize } from "@/templates/second/types/newArrival";

const SIZE_CLASSES: Record<FeaturedProductSize, string> = {
  large: "h-[360px] p-6 sm:p-8 lg:h-auto lg:min-h-[600px] lg:flex-1 lg:px-[30px] lg:pb-[26px]",
  wide: "h-[220px] p-6 sm:p-8 lg:h-auto lg:min-h-[274px] lg:flex-1 lg:px-[30px] lg:pb-[28px]",
  small: "h-[220px] w-full p-6 sm:flex-1 lg:h-[296px] lg:px-[30px] lg:pb-[26px]",
};

interface FeaturedCardProps {
  product: FeaturedProduct;
  className?: string;
}

export default function FeaturedCard({ product, className = "" }: FeaturedCardProps) {
  const resolvedSize: FeaturedProductSize = product.size || "small";
  const cta = product.ctaLabel || "Shop Now";

  return (
    <Link
      href={product.href}
      className={`relative flex flex-col justify-end overflow-hidden rounded-xl bg-ink-deep shadow-[0_8.19px_24.57px_rgba(0,0,0,0.07)] ${SIZE_CLASSES[resolvedSize]} ${className}`.trim()}
    >
      <Image
        src={product.imageSrc}
        alt={product.imageAlt || product.title}
        fill
        sizes="(max-width: 1023px) 100vw, 585px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative flex flex-col gap-3 lg:gap-6">
        <div className="flex flex-col gap-2 lg:gap-3">
          <h3 className="line-clamp-2 text-xl font-bold text-surface-soft lg:text-[32px]">
            {product.title}
          </h3>
          <p className="line-clamp-2 text-sm text-surface-soft lg:text-lg">
            {product.description}
          </p>
        </div>
        <div className="flex flex-col items-start">
          <span className="w-fit text-xl font-bold text-white">{cta}</span>
          <span aria-hidden="true" className="h-px w-[103px] bg-white/50" />
        </div>
      </div>
    </Link>
  );
}
