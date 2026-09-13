import type { CartItem, CheckoutStep, CartPageData } from "@/templates/second/types/cart";
import type { Product } from "@/templates/second/types/product";
import { ALL_PRODUCTS } from "@/templates/second/lib/mock/categoryListing";
import { routes } from "@/config/routes";

/**
 * Cart fixtures, built from the real catalog so every line item links to a
 * working product page and its pricing matches the catalogue listing.
 */

const COLORS = [
  { name: "Deep Purple", hex: "#594F63" },
  { name: "Graphite", hex: "#2E2C2F" },
  { name: "Silver", hex: "#D9D9D9" },
] as const;

/** Deterministic picks so the seeded cart is identical on every build. */
const seeded = (offset: number, count: number): Product[] =>
  Array.from({ length: count }, (_, i) => ALL_PRODUCTS[(offset + i * 11) % ALL_PRODUCTS.length]);

export const initialCartItems: CartItem[] = seeded(2, 3).map((product, index) => {
  const color = COLORS[index % COLORS.length];
  return {
    id: `cart-item-${index + 1}`,
    productId: product.id,
    name: product.name,
    slug: product.slug ?? product.id,
    image: product.imageSrc,
    color: color.name,
    colorHex: color.hex,
    originalPrice: product.originalPrice,
    price: product.price,
    quantity: index === 1 ? 2 : 1,
    stock: product.stock ?? 12,
    freeDelivery: product.freeDelivery ?? false,
    guaranteed: true,
  };
});

export const checkoutSteps: CheckoutStep[] = [
  {
    id: "step-cart",
    label: "Cart",
    href: routes.cart,
    iconName: "cart",
    status: "active",
    stepNumber: 1,
  },
  {
    id: "step-checkout",
    label: "Checkout",
    href: routes.checkout,
    iconName: "checkout",
    status: "upcoming",
    stepNumber: 2,
  },
  {
    id: "step-payment",
    label: "Payment",
    href: routes.payment,
    iconName: "payment",
    status: "upcoming",
    stepNumber: 3,
  },
];

export const relatedCartProducts: Product[] = seeded(40, 5);

export const initialCartPageData: CartPageData = {
  title: "Shopping Cart",
  subtitle: "Review your items and proceed to checkout",
  initialItems: initialCartItems,
  steps: checkoutSteps,
  relatedProducts: relatedCartProducts,
  // Pricing rules the backend owns; the cart store reads them from here.
  estimatedTaxRate: 0.0825,
  estimatedShippingFee: 29.0,
  freeShippingThreshold: 500.0,
};
