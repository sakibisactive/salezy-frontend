import { apiClient } from "@/templates/second/lib/api/client";
import { resourceList } from "@/lib/api/resource";
import {
  checkoutSteps,
  initialCartPageData,
  relatedCartProducts,
} from "@/templates/second/lib/mock/cart";
import type { CartPageData, CartItem, CheckoutStep } from "@/templates/second/types/cart";
import type { Product } from "@/templates/second/types/product";

/**
 * Fetches the complete Cart page configuration and initial state.
 */
export async function getCartPageData(): Promise<CartPageData> {
  const res = await apiClient<CartPageData>("/cart/config", {
    next: { revalidate: 60 },
  });

  if (res.ok && res.data) {
    return res.data;
  }

  return { ...initialCartPageData };
}

/**
 * Fetches real-time server cart items for authenticated / guest session.
 */
export async function fetchServerCart(): Promise<CartItem[]> {
  const res = await apiClient<CartItem[] | { items: CartItem[] }>("/cart", {
    cache: "no-store",
  });

  if (res.ok && res.data) {
    const items = "items" in res.data ? res.data.items : res.data;
    return items || [];
  }

  return [...initialCartPageData.initialItems];
}

/**
 * Fetches related products recommendation for the cart page.
 */
export async function getRelatedCartProducts(): Promise<Product[]> {
  const res = await apiClient<Product[]>("/products/related?category=cart", {
    next: { revalidate: 300 },
  });

  if (res.ok && res.data) {
    return res.data;
  }

  return [...relatedCartProducts];
}

/**
 * Validates a promo or discount code against the backend.
 */
export async function validatePromoCode(
  code: string
): Promise<{ valid: boolean; discountAmount?: number; discountPercentage?: number; message?: string }> {
  const normalized = code.trim().toUpperCase();

  const apiRes = await apiClient<{ valid: boolean; discountAmount?: number; discountPercentage?: number; message?: string }>(
    "/coupons/validate",
    {
      method: "POST",
      body: JSON.stringify({ code: normalized }),
    }
  );

  if (apiRes.error !== "MOCK_MODE_ACTIVE") {
    if (apiRes.ok && apiRes.data) {
      return apiRes.data;
    }
    return { valid: false, message: apiRes.error || "Invalid promo code" };
  }

  // Local validation fallback
  if (normalized === "SALEZY10" || normalized === "DISCOUNT10") {
    return { valid: true, discountPercentage: 10, message: "10% discount applied!" };
  }
  if (normalized === "SALEZY50" || normalized === "PROMO50") {
    return { valid: true, discountAmount: 50, message: "$50 off your order!" };
  }
  if (normalized.length > 0) {
    return { valid: false, message: "Invalid or expired promo code" };
  }
  return { valid: false, message: "Please enter a promo code" };
}

/**
 * Validates a loyalty / bonus card against the backend.
 */
export async function validateBonusCard(
  cardNumber: string
): Promise<{ valid: boolean; discountAmount?: number; message?: string }> {
  const cleaned = cardNumber.trim();

  const apiRes = await apiClient<{ valid: boolean; discountAmount?: number; message?: string }>(
    "/bonus-cards/validate",
    {
      method: "POST",
      body: JSON.stringify({ cardNumber: cleaned }),
    }
  );

  if (apiRes.error !== "MOCK_MODE_ACTIVE") {
    if (apiRes.ok && apiRes.data) {
      return apiRes.data;
    }
    return { valid: false, message: apiRes.error || "Invalid bonus card" };
  }

  // Local validation fallback
  if (cleaned.length >= 8) {
    return { valid: true, discountAmount: 25, message: "Bonus card applied: $25 bonus reward!" };
  }
  if (cleaned.length > 0) {
    return { valid: false, message: "Card number must be at least 8 digits" };
  }
  return { valid: false, message: "Please enter your bonus card number" };
}

/**
 * The checkout funnel steps, shared by the cart, checkout, payment and
 * payment-result pages so the progress bar is defined in exactly one place.
 */
export async function getCheckoutSteps(): Promise<CheckoutStep[]> {
  return resourceList<CheckoutStep>("/checkout/steps", checkoutSteps);
}
