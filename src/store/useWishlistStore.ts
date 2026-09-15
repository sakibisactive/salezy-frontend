import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { useToastStore } from "./useToastStore";

export interface WishlistItem {
  id: string;
  name?: string;
  title?: string;
  slug?: string;
  price?: number;
  originalPrice?: number;
  imageSrc?: string;
  imageAlt?: string;
  rating?: number;
  reviewCount?: number;
  href?: string;
}

interface WishlistState {
  ids: string[];
  items: WishlistItem[];
  hasHydrated: boolean;

  setHasHydrated: (val: boolean) => void;
  toggle: <T extends { id: string; name?: string; title?: string }>(productOrId: string | T) => void;
  removeItem: (id: string) => void;
  has: (id: string) => boolean;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      items: [],
      hasHydrated: false,

      setHasHydrated: (val) => set({ hasHydrated: val }),

      has: (id) => get().ids.includes(id),

      toggle: (productOrId) => {
        const id = typeof productOrId === "string" ? productOrId : productOrId.id;
        const exists = get().ids.includes(id);

        if (exists) {
          set((state) => ({
            ids: state.ids.filter((x) => x !== id),
            items: state.items.filter((x) => x.id !== id),
          }));
          const name = typeof productOrId !== "string" ? (productOrId.name || productOrId.title) : undefined;
          useToastStore.getState().info(
            name ? `Removed ${name} from your wishlist` : "Removed item from your wishlist"
          );
        } else {
          const item: WishlistItem =
            typeof productOrId === "string"
              ? { id }
              : {
                  ...productOrId,
                  id,
                  name: productOrId.name || productOrId.title,
                };
          set((state) => ({
            ids: [...state.ids, id],
            items: [...state.items.filter((x) => x.id !== id), item],
          }));
          const name = typeof productOrId !== "string" ? (productOrId.name || productOrId.title) : undefined;
          useToastStore.getState().success(
            name ? `Added ${name} to your wishlist!` : "Added item to your wishlist!"
          );
        }
      },

      removeItem: (id) => {
        const item = get().items.find((x) => x.id === id);
        set((state) => ({
          ids: state.ids.filter((x) => x !== id),
          items: state.items.filter((x) => x.id !== id),
        }));
        useToastStore.getState().info(
          item?.name ? `Removed ${item.name} from your wishlist` : "Removed item from your wishlist"
        );
      },

      clear: () => {
        set({ ids: [], items: [] });
        useToastStore.getState().info("Wishlist cleared");
      },
    }),
    {
      name: "salezy-wishlist",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ ids: state.ids, items: state.items }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
);
