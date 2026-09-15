import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, CartItemInput } from "@/templates/second/types/cart";
import { DEFAULT_PRICING, getDynamicCommerceConfig } from "@/config/commerce";
import { useToastStore } from "./useToastStore";

export type { CartItem, CartItemInput };

export interface CartPricingConfig {
  taxRate: number;
  flatShipping: number;
  freeShippingThreshold: number;
}

export { DEFAULT_PRICING };

const round2 = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

function definedPricing(pricing?: Partial<CartPricingConfig>): Partial<CartPricingConfig> {
  if (!pricing) return {};
  return Object.fromEntries(
    Object.entries(pricing).filter(([, value]) => value !== undefined && value !== null)
  ) as Partial<CartPricingConfig>;
}

export interface CartState extends CartPricingConfig {
  items: CartItem[];
  promoCode: string | null;
  promoDiscount: number;
  bonusCard: string | null;
  bonusDiscount: number;
  isHydrated: boolean;

  hydrate: (items: CartItem[], pricing?: Partial<CartPricingConfig>) => void;
  setPricing: (pricing: Partial<CartPricingConfig>) => void;
  addItem: (item: CartItemInput, showToast?: boolean) => void;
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
      ...getDynamicCommerceConfig(),

      hydrate: (items, pricing) =>
        set((state) => ({
          items: state.isHydrated || state.items.length > 0 ? state.items : items,
          count: countItems(state.isHydrated || state.items.length > 0 ? state.items : items),
          isHydrated: true,
          ...definedPricing(pricing),
        })),

      setPricing: (pricing) => set(definedPricing(pricing)),

      addItem: (itemInput, showToast = true) => {
        const quantityToAdd = itemInput.quantity ?? 1;
        set((state) => {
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
        });

        if (showToast) {
          useToastStore.getState().success(
            `Added ${itemInput.name || "item"} to your cart!`
          );
        }
      },

      removeItem: (id) => {
        const item = get().items.find((x) => x.id === id);
        set((state) => {
          const items = state.items.filter((i) => i.id !== id);
          return { items, count: countItems(items) };
        });
        if (item?.name) {
          useToastStore.getState().info(`Removed ${item.name} from cart`);
        }
      },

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

      applyPromo: (code, discount) => {
        set({ promoCode: code, promoDiscount: discount });
        useToastStore.getState().success(`Coupon code "${code}" applied!`);
      },

      removePromo: () => {
        set({ promoCode: null, promoDiscount: 0 });
        useToastStore.getState().info("Promo code removed");
      },

      applyBonus: (card, discount) => {
        set({ bonusCard: card, bonusDiscount: discount });
        useToastStore.getState().success(`Bonus card "${card}" applied!`);
      },

      removeBonus: () => {
        set({ bonusCard: null, bonusDiscount: 0 });
        useToastStore.getState().info("Bonus card removed");
      },

      getSubtotal: () =>
        round2(get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)),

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
      partialize: (state) => ({
        items: state.items,
        count: state.count,
        promoCode: state.promoCode,
        promoDiscount: state.promoDiscount,
        bonusCard: state.bonusCard,
        bonusDiscount: state.bonusDiscount,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.isHydrated = true;
      },
    }
  )
);
