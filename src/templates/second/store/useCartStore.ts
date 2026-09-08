import { create } from "zustand";
import type { CartItem, CartItemInput } from "@/templates/second/types/cart";
import { initialCartItems } from "@/templates/second/lib/mock/cart";

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  promoDiscount: number;
  bonusCard: string | null;
  bonusDiscount: number;
  taxRate: number;
  flatShipping: number;
  freeShippingThreshold: number;

  // Actions
  addItem: (item: CartItemInput) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  increment: () => void;
  decrement: () => void;
  clearCart: () => void;
  applyPromo: (code: string, discount: number) => void;
  removePromo: () => void;
  applyBonus: (card: string, discount: number) => void;
  removeBonus: () => void;
  resetToDefault: () => void;

  // Computed / Getter helpers
  count: number;
  getSubtotal: () => number;
  getTax: () => number;
  hasFreeDelivery: () => boolean;
  getShipping: () => number;
  getTotalDiscount: () => number;
  getTotal: () => number;
}

const DEFAULT_TAX_RATE = 0.0213; // Yields ~$50 tax on $2347 subtotal
const DEFAULT_SHIPPING = 29.0;
const FREE_SHIPPING_THRESHOLD = 140.0;

const calculateItemCount = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.quantity, 0);

export const useCartStore = create<CartState>((set, get) => ({
  items: initialCartItems,
  promoCode: null,
  promoDiscount: 0,
  bonusCard: null,
  bonusDiscount: 0,
  taxRate: DEFAULT_TAX_RATE,
  flatShipping: DEFAULT_SHIPPING,
  freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
  count: calculateItemCount(initialCartItems),

  addItem: (itemInput) =>
    set((state) => {
      const existingIndex = state.items.findIndex(
        (i) => i.productId === itemInput.productId && i.color === itemInput.color
      );
      let updated: CartItem[];
      const qtyToAdd = itemInput.quantity || 1;

      if (existingIndex > -1) {
        updated = state.items.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + qtyToAdd }
            : item
        );
      } else {
        const newItem: CartItem = {
          ...itemInput,
          id: itemInput.id || `cart-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          quantity: qtyToAdd,
        };
        updated = [...state.items, newItem];
      }

      return {
        items: updated,
        count: calculateItemCount(updated),
      };
    }),

  removeItem: (id) =>
    set((state) => {
      const updated = state.items.filter((item) => item.id !== id);
      return {
        items: updated,
        count: calculateItemCount(updated),
      };
    }),

  updateQuantity: (id, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        const updated = state.items.filter((item) => item.id !== id);
        return {
          items: updated,
          count: calculateItemCount(updated),
        };
      }
      const updated = state.items.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );
      return {
        items: updated,
        count: calculateItemCount(updated),
      };
    }),

  increment: () =>
    set((state) => ({
      count: state.count + 1,
    })),

  decrement: () =>
    set((state) => ({
      count: Math.max(0, state.count - 1),
    })),

  clearCart: () =>
    set({
      items: [],
      count: 0,
      promoCode: null,
      promoDiscount: 0,
      bonusCard: null,
      bonusDiscount: 0,
    }),

  applyPromo: (code, discount) =>
    set({
      promoCode: code,
      promoDiscount: discount,
    }),

  removePromo: () =>
    set({
      promoCode: null,
      promoDiscount: 0,
    }),

  applyBonus: (card, discount) =>
    set({
      bonusCard: card,
      bonusDiscount: discount,
    }),

  removeBonus: () =>
    set({
      bonusCard: null,
      bonusDiscount: 0,
    }),

  resetToDefault: () =>
    set({
      items: initialCartItems,
      count: calculateItemCount(initialCartItems),
      promoCode: null,
      promoDiscount: 0,
      bonusCard: null,
      bonusDiscount: 0,
    }),

  getSubtotal: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  getTax: () => {
    const subtotal = get().getSubtotal();
    if (subtotal === 0) return 0;
    return Math.round(subtotal * get().taxRate);
  },

  hasFreeDelivery: () => {
    const { items, freeShippingThreshold } = get();
    if (items.length === 0) return false;
    const hasFreeItem = items.some((item) => item.freeDelivery === true);
    const subtotal = get().getSubtotal();
    const meetsThreshold = subtotal >= freeShippingThreshold;
    return hasFreeItem || meetsThreshold;
  },

  getShipping: () => {
    const { items, flatShipping } = get();
    if (items.length === 0) return 0;
    if (get().hasFreeDelivery()) return 0;
    return flatShipping;
  },

  getTotalDiscount: () => {
    const { promoDiscount, bonusDiscount } = get();
    return promoDiscount + bonusDiscount;
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    if (subtotal === 0) return 0;
    const tax = get().getTax();
    const shipping = get().getShipping();
    const discount = get().getTotalDiscount();
    return Math.max(0, subtotal + tax + shipping - discount);
  },
}));
