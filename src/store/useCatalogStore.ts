import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface CatalogState {
  viewMode: "grid" | "list";
  setViewMode: (mode: "grid" | "list") => void;
}

export const useCatalogStore = create<CatalogState>()(
  persist(
    (set) => ({
      viewMode: "grid",
      setViewMode: (mode) => set({ viewMode: mode }),
    }),
    {
      name: "salezy-catalog-preferences",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
