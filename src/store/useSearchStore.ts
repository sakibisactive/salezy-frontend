import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface SearchState {
  query: string;
  recentSearches: string[];
  setQuery: (query: string) => void;
  clearQuery: () => void;
  addRecentSearch: (term: string) => void;
  removeRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      query: "",
      recentSearches: [],

      setQuery: (query) => set({ query }),
      clearQuery: () => set({ query: "" }),

      addRecentSearch: (term) => {
        const trimmed = term.trim();
        if (!trimmed) return;
        set((state) => {
          const filtered = state.recentSearches.filter((t) => t.toLowerCase() !== trimmed.toLowerCase());
          return { recentSearches: [trimmed, ...filtered].slice(0, 8) };
        });
      },

      removeRecentSearch: (term) =>
        set((state) => ({
          recentSearches: state.recentSearches.filter((t) => t !== term),
        })),

      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: "salezy-recent-searches",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ recentSearches: state.recentSearches }),
    }
  )
);
