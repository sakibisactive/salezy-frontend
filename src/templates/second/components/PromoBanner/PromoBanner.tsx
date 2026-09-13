import Image from "next/image";
import Link from "next/link";
import { getPromoBannerData } from "@/templates/second/lib/api/promoBanner";
import type { PromoBannerData } from "@/templates/second/types/promoBanner";

interface PromoBannerProps {
  data?: PromoBannerData;
  className?: string;
}

export default async function PromoBanner({ data, className = "" }: PromoBannerProps) {
  const { eyebrow, heading, ctaLabel, ctaHref, imageSrc, imageAlt } =
    data ?? (await getPromoBannerData());

  return (
    <section
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] ${className}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-[1440px]">
        <div className="relative flex h-auto w-full flex-col items-center justify-between gap-8 overflow-hidden rounded-xl bg-ink-deep px-6 py-10 lg:h-[513px] lg:flex-row lg:gap-0 lg:pr-[46px] lg:pl-[57px] lg:py-0">
          <div className="relative flex w-full flex-col gap-4 lg:w-[454px] lg:gap-8">
            <div className="flex flex-col gap-2 lg:gap-[18px]">
              <span className="text-lg font-medium text-brand lg:text-2xl">{eyebrow}</span>
              <h2 className="text-3xl font-bold text-surface-soft lg:text-[48px] lg:leading-[57.6px]">
                {heading}
              </h2>
            </div>
            <Link
              href={ctaHref}
              className="flex w-fit items-center justify-center gap-2.5 rounded-lg border border-brand/40 bg-brand px-8 py-4 text-base font-semibold text-surface-soft hover:bg-brand-strong"
            >
              {ctaLabel}
            </Link>
          </div>

          <div className="relative h-[220px] w-full max-w-[400px] sm:h-[300px] lg:h-[431px] lg:w-[615px] lg:max-w-none">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[38px] left-1/2 h-[513px] w-[517px] -translate-x-1/2 rounded-full bg-[#d9d9d9] opacity-30 blur-[205px] lg:left-[27px] lg:translate-x-0"
            />
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={583}
              height={339}
              sizes="(max-width: 1023px) 85vw, 583px"
              className="absolute bottom-0 left-1/2 h-auto w-[85%] max-w-[400px] -translate-x-1/2 object-contain lg:bottom-[46px] lg:w-full lg:max-w-[583px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
