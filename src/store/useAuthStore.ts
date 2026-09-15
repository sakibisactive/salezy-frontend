import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { AuthUser, SignInFormData, SignUpFormData } from "@/templates/second/types/auth";
import {
  loginWithCredentials,
  loginWithGoogle,
  registerAccount,
} from "@/templates/second/lib/api/auth";
import { useToastStore } from "./useToastStore";

export type { AuthUser, SignInFormData, SignUpFormData };

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;

  signIn: (data: SignInFormData) => Promise<boolean>;
  signInWithGoogle: () => Promise<boolean>;
  signUp: (data: SignUpFormData) => Promise<boolean>;
  signOut: () => void;
  clearError: () => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,
      hasHydrated: false,

      setHasHydrated: (value) => set({ hasHydrated: value }),

      signIn: async (data) => {
        set({ isLoading: true, error: null });
        const res = await loginWithCredentials(data);
        if (res.success && res.user) {
          set({ user: res.user, token: res.token ?? null, isLoading: false });
          useToastStore.getState().success(`Welcome back, ${res.user.fullName}!`);
          return true;
        }
        const errorMsg = res.message ?? "Unable to sign in.";
        set({ isLoading: false, error: errorMsg });
        useToastStore.getState().error(errorMsg);
        return false;
      },

      signInWithGoogle: async () => {
        set({ isLoading: true, error: null });
        const res = await loginWithGoogle();
        if (res.success && res.user) {
          set({ user: res.user, token: res.token ?? null, isLoading: false });
          useToastStore.getState().success(`Welcome, ${res.user.fullName}!`);
          return true;
        }
        const errorMsg = res.message ?? "Google sign-in failed.";
        set({ isLoading: false, error: errorMsg });
        useToastStore.getState().error(errorMsg);
        return false;
      },

      signUp: async (data) => {
        set({ isLoading: true, error: null });
        const res = await registerAccount(data);
        if (res.success && res.user) {
          set({ user: res.user, token: res.token ?? null, isLoading: false });
          useToastStore.getState().success(`Account created! Welcome, ${res.user.fullName}!`);
          return true;
        }
        const errorMsg = res.message ?? "Unable to create account.";
        set({ isLoading: false, error: errorMsg });
        useToastStore.getState().error(errorMsg);
        return false;
      },

      signOut: () => {
        const currentUser = get().user;
        set({ user: null, token: null, error: null });
        useToastStore.getState().info(
          currentUser ? `Signed out ${currentUser.fullName}` : "You have signed out."
        );
      },
      clearError: () => set({ error: null }),
      isAuthenticated: () => Boolean(get().user),
    }),
    {
      name: "salezy-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user, token: state.token }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
);
