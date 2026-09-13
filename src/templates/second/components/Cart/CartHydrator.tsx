"use client";

import { useEffect } from "react";
import { useCartStore, type CartPricingConfig } from "@/templates/second/store/useCartStore";
import type { CartItem } from "@/templates/second/types/cart";

interface CartHydratorProps {
  /** Server-fetched cart, used to seed the store when there is no local cart. */
  initialItems?: CartItem[];
  /** Server-owned pricing rules. */
  pricing?: Partial<CartPricingConfig>;
}

/**
 * Seeds the cart store once per page.
 *
 * Rendered by pages rather than by a specific card, so any combination of cart
 * components can mount without each one racing to hydrate.
 */
export default function CartHydrator({ initialItems = [], pricing }: CartHydratorProps) {
  const hydrate = useCartStore((state) => state.hydrate);

  useEffect(() => {
    hydrate(initialItems, pricing);
    // Seeding must happen once on mount; later prop identity changes are not
    // meant to re-seed and clobber the shopper's edits.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
