import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface RecentlyViewedItem {
  id: string;
  name: string;
  slug?: string;
  href: string;
  imageSrc: string;
  imageAlt?: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  [key: string]: unknown;
}

interface RecentlyViewedState {
  items: RecentlyViewedItem[];
  addItem: (item: RecentlyViewedItem) => void;
  clear: () => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (item) =>
        set((state) => {
          const filtered = state.items.filter((i) => i.id !== item.id);
          return { items: [item, ...filtered].slice(0, 10) };
        }),

      clear: () => set({ items: [] }),
    }),
    {
      name: "salezy-recently-viewed",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
