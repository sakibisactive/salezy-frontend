import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  UserProfile,
  UserAddress,
  UserPaymentMethod,
  AccountTabId,
} from "@/templates/second/types/account";
import { useToastStore } from "./useToastStore";

interface AccountStoreState {
  profile: UserProfile | null;
  addresses: UserAddress[];
  paymentMethods: UserPaymentMethod[];
  activeTab: AccountTabId;
  hasHydrated: boolean;

  setHasHydrated: (val: boolean) => void;
  initAccount: (data: {
    profile?: UserProfile;
    addresses?: UserAddress[];
    paymentMethods?: UserPaymentMethod[];
  }) => void;
  setActiveTab: (tab: AccountTabId) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addAddress: (address: Omit<UserAddress, "id">) => UserAddress;
  updateAddress: (id: string, address: Partial<UserAddress>) => void;
  deleteAddress: (id: string) => void;
  setDefaultShipping: (id: string) => void;
  setDefaultBilling: (id: string) => void;
  addPaymentMethod: (method: Omit<UserPaymentMethod, "id">) => UserPaymentMethod;
  deletePaymentMethod: (id: string) => void;
  setDefaultPaymentMethod: (id: string) => void;
}

export const useAccountStore = create<AccountStoreState>()(
  persist(
    (set) => ({
      profile: null,
      addresses: [],
      paymentMethods: [],
      activeTab: "profile",
      hasHydrated: false,

      setHasHydrated: (val) => set({ hasHydrated: val }),

      initAccount: (data) =>
        set((state) => ({
          profile: state.profile ?? data.profile ?? null,
          addresses: state.addresses.length > 0 ? state.addresses : (data.addresses ?? []),
          paymentMethods:
            state.paymentMethods.length > 0 ? state.paymentMethods : (data.paymentMethods ?? []),
        })),

      setActiveTab: (tab) => set({ activeTab: tab }),

      updateProfile: (updates) => {
        set((state) => ({
          profile: state.profile ? { ...state.profile, ...updates } : (updates as UserProfile),
        }));
        useToastStore.getState().success("Profile updated successfully!");
      },

      addAddress: (addressData) => {
        const newAddress: UserAddress = {
          ...addressData,
          id: `addr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        };
        set((state) => {
          let updated = state.addresses;
          if (newAddress.isDefaultShipping) {
            updated = updated.map((a) => ({ ...a, isDefaultShipping: false }));
          }
          if (newAddress.isDefaultBilling) {
            updated = updated.map((a) => ({ ...a, isDefaultBilling: false }));
          }
          return { addresses: [...updated, newAddress] };
        });
        useToastStore.getState().success("Address added successfully!");
        return newAddress;
      },

      updateAddress: (id, addressData) => {
        set((state) => ({
          addresses: state.addresses.map((a) => (a.id === id ? { ...a, ...addressData } : a)),
        }));
        useToastStore.getState().success("Address updated!");
      },

      deleteAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.filter((a) => a.id !== id),
        }));
        useToastStore.getState().info("Address removed");
      },

      setDefaultShipping: (id) =>
        set((state) => ({
          addresses: state.addresses.map((a) => ({
            ...a,
            isDefaultShipping: a.id === id,
          })),
        })),

      setDefaultBilling: (id) =>
        set((state) => ({
          addresses: state.addresses.map((a) => ({
            ...a,
            isDefaultBilling: a.id === id,
          })),
        })),

      addPaymentMethod: (methodData) => {
        const newMethod: UserPaymentMethod = {
          ...methodData,
          id: `pm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        };
        set((state) => {
          let updated = state.paymentMethods;
          if (newMethod.isDefault) {
            updated = updated.map((m) => ({ ...m, isDefault: false }));
          }
          return { paymentMethods: [...updated, newMethod] };
        });
        useToastStore.getState().success("Payment method added!");
        return newMethod;
      },

      deletePaymentMethod: (id) => {
        set((state) => ({
          paymentMethods: state.paymentMethods.filter((m) => m.id !== id),
        }));
        useToastStore.getState().info("Payment method removed");
      },

      setDefaultPaymentMethod: (id) =>
        set((state) => ({
          paymentMethods: state.paymentMethods.map((m) => ({
            ...m,
            isDefault: m.id === id,
          })),
        })),
    }),
    {
      name: "salezy-account",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        profile: state.profile,
        addresses: state.addresses,
        paymentMethods: state.paymentMethods,
        activeTab: state.activeTab,
      }),
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
);
