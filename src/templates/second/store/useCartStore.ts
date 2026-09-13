import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, CartItemInput } from "@/templates/second/types/cart";

/**
 * Cart state.
 *
 * Starts empty and is filled by `hydrate()` from the API bridge, so the cart
 * reflects whatever the backend (or mock) returns rather than a mock list
 * compiled into the bundle. Pricing rules are injected the same way.
 */

export interface CartPricingConfig {
  taxRate: number;
  flatShipping: number;
  freeShippingThreshold: number;
}

export const DEFAULT_PRICING: CartPricingConfig = {
  taxRate: 0.0213,
  flatShipping: 29,
  freeShippingThreshold: 140,
};

/** Money must not accumulate binary float error across a cart. */
const round2 = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

/**
 * Drop undefined entries so an optional field the API omitted does not
 * overwrite a sane default with `undefined`.
 */
function definedPricing(pricing?: Partial<CartPricingConfig>): Partial<CartPricingConfig> {
  if (!pricing) return {};
  return Object.fromEntries(
    Object.entries(pricing).filter(([, value]) => value !== undefined && value !== null)
  ) as Partial<CartPricingConfig>;
}

interface CartState extends CartPricingConfig {
  items: CartItem[];
  promoCode: string | null;
  promoDiscount: number;
  bonusCard: string | null;
  bonusDiscount: number;
  /** False until `hydrate` runs, so the UI can distinguish "empty" from "loading". */
  isHydrated: boolean;

  hydrate: (items: CartItem[], pricing?: Partial<CartPricingConfig>) => void;
  setPricing: (pricing: Partial<CartPricingConfig>) => void;
  addItem: (item: CartItemInput) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyPromo: (code: string, discount: number) => void;
  removePromo: () => void;
  applyBonus: (card: string, discount: number) => void;
  removeBonus: () => void;

  count: number;
  getSubtotal: () => number;
  getTax: () => number;
  hasFreeDelivery: () => boolean;
  getShipping: () => number;
  getTotalDiscount: () => number;
  getTotal: () => number;
}

const countItems = (items: CartItem[]) => items.reduce((sum, item) => sum + item.quantity, 0);

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      count: 0,
      promoCode: null,
      promoDiscount: 0,
      bonusCard: null,
      bonusDiscount: 0,
      isHydrated: false,
      ...DEFAULT_PRICING,

      hydrate: (items, pricing) =>
        set((state) => ({
          // A persisted local cart wins over the seed list, so a reload never
          // discards what the shopper added.
          items: state.isHydrated || state.items.length > 0 ? state.items : items,
          count: countItems(state.isHydrated || state.items.length > 0 ? state.items : items),
          isHydrated: true,
          ...definedPricing(pricing),
        })),

      setPricing: (pricing) => set(definedPricing(pricing)),

      addItem: (itemInput) =>
        set((state) => {
          const quantityToAdd = itemInput.quantity ?? 1;
          const existingIndex = state.items.findIndex(
            (item) => item.productId === itemInput.productId && item.color === itemInput.color
          );

          const items =
            existingIndex > -1
              ? state.items.map((item, index) =>
                  index === existingIndex
                    ? { ...item, quantity: item.quantity + quantityToAdd }
                    : item
                )
              : [
                  ...state.items,
                  {
                    ...itemInput,
                    id:
                      itemInput.id ??
                      `cart-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                    quantity: quantityToAdd,
                  } as CartItem,
                ];

          return { items, count: countItems(items) };
        }),

      removeItem: (id) =>
        set((state) => {
          const items = state.items.filter((item) => item.id !== id);
          return { items, count: countItems(items) };
        }),

      updateQuantity: (id, quantity) =>
        set((state) => {
          const items =
            quantity <= 0
              ? state.items.filter((item) => item.id !== id)
              : state.items.map((item) => (item.id === id ? { ...item, quantity } : item));
          return { items, count: countItems(items) };
        }),

      clearCart: () =>
        set({
          items: [],
          count: 0,
          promoCode: null,
          promoDiscount: 0,
          bonusCard: null,
          bonusDiscount: 0,
        }),

      applyPromo: (code, discount) => set({ promoCode: code, promoDiscount: discount }),
      removePromo: () => set({ promoCode: null, promoDiscount: 0 }),
      applyBonus: (card, discount) => set({ bonusCard: card, bonusDiscount: discount }),
      removeBonus: () => set({ bonusCard: null, bonusDiscount: 0 }),

      getSubtotal: () =>
        round2(get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)),

      // Rounded to cents, not to whole units — the previous Math.round() here
      // silently dropped the fractional part of every tax charge.
      getTax: () => round2(get().getSubtotal() * get().taxRate),

      hasFreeDelivery: () => {
        const { items, freeShippingThreshold } = get();
        if (items.length === 0) return false;
        return (
          items.some((item) => item.freeDelivery === true) ||
          get().getSubtotal() >= freeShippingThreshold
        );
      },

      getShipping: () => {
        const { items, flatShipping } = get();
        if (items.length === 0) return 0;
        return get().hasFreeDelivery() ? 0 : flatShipping;
      },

      getTotalDiscount: () => round2(get().promoDiscount + get().bonusDiscount),

      getTotal: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        return round2(
          Math.max(0, subtotal + get().getTax() + get().getShipping() - get().getTotalDiscount())
        );
      },
    }),
    {
      name: "salezy-cart",
      storage: createJSONStorage(() => localStorage),
      // Persist the shopper's cart, never the server-owned pricing rules.
      partialize: (state) => ({
        items: state.items,
        count: state.count,
        promoCode: state.promoCode,
        promoDiscount: state.promoDiscount,
        bonusCard: state.bonusCard,
        bonusDiscount: state.bonusDiscount,
      }),
    }
  )
);
