import type { HeroWidgetsContent } from '@/templates/first/types';
import { formatMoney } from "@/lib/format";

export const mockHeroWidgets: HeroWidgetsContent = {
  promo: {
    id: "xbox-consoles",
    caption: "THE BEST PLACE TO PLAY",
    title: "Xbox Consoles",
    description:
      `Save up to 50% on select Xbox games. Get 3 months of PC Game Pass for ${formatMoney(200, { currency: "BDT", decimals: false })}`,
    cta: { label: "Shop Now", href: "/category/gaming" },
    image: {
      src: "/first/images/hero/xbox-console.png",
      alt: "Xbox console with controller",
      width: 1000,
      height: 1000,
    },
    price: 400,
    currency: "BDT",

    slides: [
      { id: "slide-1", active: true },
      { id: "slide-2", active: false },
      { id: "slide-3", active: false },
    ],
  },
  deal: {
    id: "pixel-6-pro",
    label: "Summer Sales",
    title: "New Google Pixel 6 Pro",
    badge: "29% OFF",
    cta: { label: "Shop Now", href: "/product/google-pixel-6-pro" },
    image: {
      src: "/first/images/hero/pixel-6-pro.png",
      alt: "Google Pixel 6 Pro smartphone",
      width: 500,
      height: 500,
    },
  },
  product: {
    id: "flipbuds-pro",
    title: "Xiaomi FlipBuds Pro",
    price: 700,
    currency: "BDT",
    cta: { label: "Shop Now", href: "/product/xiaomi-flipbuds-pro" },
    image: {
      src: "/first/images/hero/flipbuds-pro.png",
      alt: "Xiaomi FlipBuds Pro wireless earbuds",
      width: 500,
      height: 500,
    },
  },
};
