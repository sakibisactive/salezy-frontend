/**
 * Commerce behaviour that is not per-product.
 *
 * Kept out of components so a store-wide policy change is one edit here (or a
 * value served from the backend), not a hunt through JSX.
 */

/** Fallback ceiling for the quantity stepper when stock is unknown. */
export const DEFAULT_MAX_ORDER_QUANTITY = Number(
  process.env.NEXT_PUBLIC_MAX_ORDER_QUANTITY ?? 99
);

/** Threshold under which a product is flagged as running low. */
export const LOW_STOCK_THRESHOLD = Number(process.env.NEXT_PUBLIC_LOW_STOCK_THRESHOLD ?? 10);
