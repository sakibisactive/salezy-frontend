export const routes = {
  home: "/",
  about: "/about",
  contact: "/contact",
  blog: "/blog",
  cart: "/cart",
  checkout: "/checkout",
  payment: "/payment",
  paymentSuccess: "/payment/success",
  paymentFailed: "/payment/failed",
  signIn: "/sign-in",
  signUp: "/sign-up",
  account: "/my-account",
  privacy: "/privacy",
  terms: "/terms",
  newArrivals: "/new-arrivals",
  bestSelling: "/best-selling",

  category: (slug: string) => `/category/${slug}`,
  product: (slug: string) => `/product/${slug}`,
  accountTab: (tab: string) => `/my-account?tab=${encodeURIComponent(tab)}`,
  search: (query: string) => `/category/all?search=${encodeURIComponent(query)}`,
} as const;

export type AppRoutes = typeof routes;
