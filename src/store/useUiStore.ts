import { create } from "zustand";

export interface QuickViewProduct {
  id: string;
  name?: string;
  title?: string;
  slug?: string;
  price?: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  imageSrc?: string;
  image?: { src: string };
  images?: Array<{ src: string }>;
  brand?: string;
  href?: string;
  colors?: Array<{ id?: string; name: string; hex?: string }>;
  freeDelivery?: boolean;
}

export interface OrderModalData {
  id: string;
  orderNumber?: string;
  date?: string;
  totalAmount?: number;
  status?: string;
}

interface UiState {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  isCartDrawerOpen: boolean;
  isFilterSidebarOpen: boolean;
  quickViewProduct: QuickViewProduct | null;
  activeOrderModal: OrderModalData | null;

  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  setSearchOpen: (open: boolean) => void;
  toggleSearch: () => void;
  setCartDrawerOpen: (open: boolean) => void;
  toggleCartDrawer: () => void;
  setFilterSidebarOpen: (open: boolean) => void;
  toggleFilterSidebar: () => void;
  openQuickView: <T extends { id: string }>(product: T) => void;
  closeQuickView: () => void;
  openOrderModal: <T extends { id: string }>(order: T) => void;
  closeOrderModal: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  isMobileMenuOpen: false,
  isSearchOpen: false,
  isCartDrawerOpen: false,
  isFilterSidebarOpen: false,
  quickViewProduct: null,
  activeOrderModal: null,

  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  setSearchOpen: (open) => set({ isSearchOpen: open }),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),

  setCartDrawerOpen: (open) => set({ isCartDrawerOpen: open }),
  toggleCartDrawer: () => set((state) => ({ isCartDrawerOpen: !state.isCartDrawerOpen })),

  setFilterSidebarOpen: (open) => set({ isFilterSidebarOpen: open }),
  toggleFilterSidebar: () => set((state) => ({ isFilterSidebarOpen: !state.isFilterSidebarOpen })),

  openQuickView: (product) => set({ quickViewProduct: product as unknown as QuickViewProduct }),
  closeQuickView: () => set({ quickViewProduct: null }),

  openOrderModal: (order) => set({ activeOrderModal: order as unknown as OrderModalData }),
  closeOrderModal: () => set({ activeOrderModal: null }),
}));
