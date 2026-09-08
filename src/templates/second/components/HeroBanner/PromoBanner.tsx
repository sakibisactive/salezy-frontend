import PromoBannerSlider, { PromoBannerSlide } from "@/templates/second/components/ui/PromoBannerSlider";
import type { HeroPromo } from "@/templates/second/types/hero";

interface PromoBannerProps {
  promo: HeroPromo;
}

export default function PromoBanner({ promo }: PromoBannerProps) {
  const slides: PromoBannerSlide[] =
    promo.slides && promo.slides.length > 0
      ? promo.slides
      : [
          {
            id: "default-slide",
            title: promo.title,
            imageSrc: promo.imageSrc,
            imageAlt: promo.imageAlt,
            ctaHref: promo.ctaHref,
            ctaLabel: promo.ctaLabel,
          },
        ];

  return <PromoBannerSlider slides={slides} />;
}

