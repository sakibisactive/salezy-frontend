import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { AuthUser, SignInFormData, SignUpFormData } from "@/templates/second/types/auth";
import {
  loginWithCredentials,
  loginWithGoogle,
  registerAccount,
} from "@/templates/second/lib/api/auth";

/**
 * Session state.
 *
 * Previously the sign-in form called the API and navigated away without
 * recording anything, so the app never actually knew who was signed in. The
 * token lives here so `apiClient` calls can be authorised once a real backend
 * is wired up.
 */
interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  /**
   * False until the persisted session has been read from storage. Guards must
   * wait for this, or they redirect signed-in users on the first paint.
   */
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
          return true;
        }
        set({ isLoading: false, error: res.message ?? "Unable to sign in." });
        return false;
      },

      signInWithGoogle: async () => {
        set({ isLoading: true, error: null });
        const res = await loginWithGoogle();
        if (res.success && res.user) {
          set({ user: res.user, token: res.token ?? null, isLoading: false });
          return true;
        }
        set({ isLoading: false, error: res.message ?? "Google sign-in failed." });
        return false;
      },

      signUp: async (data) => {
        set({ isLoading: true, error: null });
        const res = await registerAccount(data);
        if (res.success && res.user) {
          set({ user: res.user, token: res.token ?? null, isLoading: false });
          return true;
        }
        set({ isLoading: false, error: res.message ?? "Unable to create account." });
        return false;
      },

      signOut: () => set({ user: null, token: null, error: null }),
      clearError: () => set({ error: null }),
      isAuthenticated: () => Boolean(get().user),
    }),
    {
      name: "salezy-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user, token: state.token }),
      // Fires after rehydration, including when there was nothing stored.
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
);
