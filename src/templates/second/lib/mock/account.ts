import type {
  AccountPageData,
  AccountTabItem,
  OrderStatus,
  UserAddress,
  UserOrder,
  UserPaymentMethod,
  UserProfile,
} from "@/templates/second/types/account";
import type { Product } from "@/templates/second/types/product";
import { ALL_PRODUCTS } from "@/templates/second/lib/mock/categoryListing";

/**
 * Account fixtures.
 *
 * Orders and the wishlist are built from the real catalog, so every product a
 * shopper sees in their history also exists in the store and links to a
 * working product page.
 */

export const initialUserProfile: UserProfile = {
  id: "user-aisha-rahman",
  fullName: "Aisha Rahman",
  email: "aisha.rahman@example.com",
  mobile: "+1 (555) 234-5678",
  dateOfBirth: "1994-08-15",
  gender: "Female",
  avatarInitials: "AR",
  // No photo on file — the Avatar component falls back to the initials.
  // Set this (or have the backend return it) and every avatar surface updates.
  avatarUrl: undefined,
  memberSince: "March 2023",
  totalOrders: 12,
  isVerified: true,
};

export const ACCOUNT_TABS: AccountTabItem[] = [
  { id: "profile", label: "Personal Details", iconName: "profile" },
  { id: "orders", label: "Orders History", iconName: "orders" },
  { id: "wishlist", label: "Wishlist", iconName: "wishlist" },
  { id: "addresses", label: "Saved Addresses", iconName: "addresses" },
  { id: "payment-methods", label: "Payment Methods", iconName: "payment-methods" },
  { id: "settings", label: "Security & Settings", iconName: "settings" },
];

const STATUSES: OrderStatus[] = [
  "Delivered", "Delivered", "Shipped", "Processing",
  "Delivered", "Cancelled", "Delivered", "Refunded",
  "Shipped", "Delivered", "Processing", "Delivered",
];

const ORDER_DATES = [
  "12 Aug 2026", "05 Aug 2026", "28 Jul 2026", "19 Jul 2026",
  "02 Jul 2026", "21 Jun 2026", "09 Jun 2026", "27 May 2026",
  "14 May 2026", "30 Apr 2026", "16 Apr 2026", "03 Apr 2026",
];

const DEFAULT_ADDRESS = "742 Evergreen Terrace, Apt 4B, Springfield, OR 97477";

/** Pick a deterministic slice of the catalog so fixtures are stable build to build. */
function catalogSlice(start: number, count: number): Product[] {
  const out: Product[] = [];
  for (let i = 0; i < count; i += 1) {
    out.push(ALL_PRODUCTS[(start + i * 7) % ALL_PRODUCTS.length]);
  }
  return out;
}

const orders: UserOrder[] = STATUSES.map((status, index) => {
  const itemCount = (index % 3) + 1;
  const products = catalogSlice(index * 5, itemCount);

  const items = products.map((product, itemIndex) => ({
    productId: product.id,
    name: product.name,
    image: product.imageSrc,
    price: product.price,
    quantity: itemIndex === 0 ? 1 : (itemIndex % 2) + 1,
    variant: product.brand,
  }));

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const primary = products[0];

  return {
    id: `ord-${10428 - index * 17}`,
    orderNumber: `#SLZ-${10428 - index * 17}`,
    date: ORDER_DATES[index],
    totalAmount,
    status,
    primaryProductName: primary.name,
    primaryProductImage: primary.imageSrc,
    itemsCount: items.reduce((sum, item) => sum + item.quantity, 0),
    items,
    trackingNumber:
      status === "Shipped" || status === "Delivered"
        ? `TRK-${98347291 - index * 1013}-US`
        : undefined,
    deliveryAddress: DEFAULT_ADDRESS,
    paymentMethod: index % 3 === 0 ? "Visa ending in 4242" : "Mastercard ending in 8829",
  };
});

const addresses: UserAddress[] = [
  {
    id: "addr-home",
    type: "Home",
    recipientName: "Aisha Rahman",
    phone: "+1 (555) 234-5678",
    streetAddress: "742 Evergreen Terrace, Apt 4B",
    city: "Springfield",
    state: "OR",
    zipCode: "97477",
    country: "United States",
    isDefaultShipping: true,
    isDefaultBilling: true,
  },
  {
    id: "addr-office",
    type: "Office",
    recipientName: "Aisha Rahman",
    phone: "+1 (555) 901-2244",
    streetAddress: "218 Market Street, Suite 400",
    city: "San Francisco",
    state: "CA",
    zipCode: "94105",
    country: "United States",
    isDefaultShipping: false,
    isDefaultBilling: false,
  },
  {
    id: "addr-parents",
    type: "Other",
    recipientName: "Nadia Rahman",
    phone: "+1 (555) 778-0142",
    streetAddress: "17 Birchwood Lane",
    city: "Portland",
    state: "OR",
    zipCode: "97205",
    country: "United States",
    isDefaultShipping: false,
    isDefaultBilling: false,
  },
];

const paymentMethods: UserPaymentMethod[] = [
  {
    id: "pm-visa",
    type: "credit-card",
    cardBrand: "visa",
    cardLast4: "4242",
    cardExpiry: "04/29",
    holderName: "Aisha Rahman",
    isDefault: true,
  },
  {
    id: "pm-mastercard",
    type: "credit-card",
    cardBrand: "mastercard",
    cardLast4: "8829",
    cardExpiry: "11/27",
    holderName: "Aisha Rahman",
    isDefault: false,
  },
  {
    id: "pm-amex",
    type: "credit-card",
    cardBrand: "amex",
    cardLast4: "1007",
    cardExpiry: "02/28",
    holderName: "Aisha Rahman",
    isDefault: false,
  },
  {
    id: "pm-bkash",
    type: "mfs",
    mfsProvider: "bKash",
    mfsNumber: "+880 1712-004455",
    isDefault: false,
  },
];

export const mockAccountData: AccountPageData = {
  title: "My Account",
  breadcrumbCurrent: "My Account",
  tabs: ACCOUNT_TABS,
  profile: initialUserProfile,
  orders,
  addresses,
  paymentMethods,
  wishlist: catalogSlice(3, 9),
};
