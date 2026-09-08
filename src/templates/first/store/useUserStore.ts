import { create } from "zustand";
import { getCurrentUser } from "@/templates/first/lib/api/authApi";
import type { User } from '@/templates/first/types';

interface UserState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  loadUser: () => Promise<void>;
  clearUser: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isLoading: false,
  error: null,
  loadUser: async () => {
    set({ isLoading: true, error: null });
    try {
      set({ user: await getCurrentUser(), isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  },
  clearUser: () => set({ user: null, error: null }),
}));
