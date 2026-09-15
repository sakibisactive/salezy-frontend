import { initialCartPageData } from "@/templates/second/lib/mock/cart";

export const DEFAULT_MAX_ORDER_QUANTITY = Number(
  process.env.NEXT_PUBLIC_MAX_ORDER_QUANTITY ?? 99
);

export const LOW_STOCK_THRESHOLD = Number(
  process.env.NEXT_PUBLIC_LOW_STOCK_THRESHOLD ?? 10
);

export const getDynamicCommerceConfig = () => ({
  taxRate: Number(
    process.env.NEXT_PUBLIC_DEFAULT_TAX_RATE ??
    initialCartPageData.estimatedTaxRate ??
    0.0825
  ),
  flatShipping: Number(
    process.env.NEXT_PUBLIC_DEFAULT_SHIPPING ??
    initialCartPageData.estimatedShippingFee ??
    29
  ),
  freeShippingThreshold: Number(
    process.env.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD ??
    initialCartPageData.freeShippingThreshold ??
    500
  ),
});

export const DEFAULT_PRICING = getDynamicCommerceConfig();
