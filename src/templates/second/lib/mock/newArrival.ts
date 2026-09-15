import type { FeaturedProduct, NewArrivalData } from "@/templates/second/types/newArrival";
import { ALL_PRODUCTS } from "@/templates/second/lib/mock/categoryListing";
import { routes } from "@/config/routes";

const NEW_ARRIVALS = ALL_PRODUCTS.filter((product) => product.badges.includes("new-arrival"))
  .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))
  .slice(0, 4);

const SIZES: FeaturedProduct["size"][] = ["large", "wide", "small", "small"];

export const NEW_ARRIVAL_DATA: NewArrivalData = {
  eyebrow: "Featured",
  heading: "New Arrival",
  actionLabel: "View All",
  actionHref: routes.newArrivals,
  products: NEW_ARRIVALS.map((product, index) => ({
    id: product.id,
    title: product.name,
    description: product.shortDescription ?? "",
    ctaLabel: "Shop Now",
    href: product.href,
    imageSrc: product.imageSrc,
    imageAlt: product.imageAlt,
    size: SIZES[index] ?? "small",
  })),
};
