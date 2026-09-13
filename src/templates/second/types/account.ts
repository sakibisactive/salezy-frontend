import type { Product } from "@/templates/second/types/product";

export type GenderOption = "Female" | "Male" | "Other" | "Prefer not to say";

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  gender: GenderOption;
  /** Fallback shown when there is no avatar image. */
  avatarInitials: string;
  /** Profile photo. Falls back to initials when absent. */
  avatarUrl?: string;
  memberSince: string;
  totalOrders: number;
  /** Drives the "Verified Member" indicator instead of assuming it. */
  isVerified?: boolean;
}

export type OrderStatus =
  | "Delivered"
  | "Processing"
  | "Shipped"
  | "Cancelled"
  | "Refunded";

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variant?: string;
}

export interface UserOrder {
  id: string;
  orderNumber: string;
  date: string;
  totalAmount: number;
  status: OrderStatus;
  primaryProductName: string;
  primaryProductImage: string;
  itemsCount: number;
  items: OrderItem[];
  trackingNumber?: string;
  deliveryAddress?: string;
  paymentMethod?: string;
}

export interface UserAddress {
  id: string;
  type: "Home" | "Office" | "Other";
  recipientName: string;
  phone: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefaultShipping: boolean;
  isDefaultBilling: boolean;
}

export interface UserPaymentMethod {
  id: string;
  type: "credit-card" | "mfs" | "bank";
  cardBrand?: "visa" | "mastercard" | "amex";
  cardLast4?: string;
  cardExpiry?: string;
  holderName?: string;
  mfsProvider?: "bKash" | "Nagad" | "Rocket";
  mfsNumber?: string;
  isDefault: boolean;
}

export type AccountTabId =
  | "profile"
  | "orders"
  | "wishlist"
  | "addresses"
  | "payment-methods"
  | "settings";

export interface AccountTabItem {
  id: AccountTabId;
  label: string;
  iconName: string;
  badgeCount?: number;
}

export interface AccountPageData {
  title: string;
  breadcrumbCurrent: string;
  /** Sidebar tabs. Server-driven so sections can be added or hidden per account. */
  tabs: AccountTabItem[];
  profile: UserProfile;
  orders: UserOrder[];
  addresses: UserAddress[];
  paymentMethods: UserPaymentMethod[];
  wishlist: Product[];
}
