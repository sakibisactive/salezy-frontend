import type { Product } from "./product";

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  slug: string;
  image: string;
  color?: string;
  colorHex?: string;
  size?: string;
  originalPrice?: number;
  price: number;
  quantity: number;
  stock?: number;
  freeDelivery?: boolean;
  guaranteed?: boolean;
}

export type CartItemInput = Omit<CartItem, "id" | "quantity"> & {
  id?: string;
  quantity?: number;
};

export interface OrderSummaryData {
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  discountCode?: string | null;
  bonusCard?: string | null;
}

export interface CheckoutStep {
  id: string;
  label: string;
  href: string;
  iconName: "cart" | "checkout" | "payment" | "success";
  status: "completed" | "active" | "upcoming";
  stepNumber: number;
}

export interface CartPageData {
  title: string;
  subtitle?: string;
  initialItems: CartItem[];
  steps: CheckoutStep[];
  relatedProducts: Product[];
  estimatedTaxRate: number;
  estimatedShippingFee: number;
  freeShippingThreshold?: number;
}
