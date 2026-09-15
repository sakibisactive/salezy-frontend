"use client";

import { useEffect, useRef } from "react";
import { useCartStore, type CartPricingConfig } from "@/store/useCartStore";
import type { CartItem } from "@/templates/second/types/cart";

interface CartHydratorProps {
  initialItems?: CartItem[];
  pricing?: Partial<CartPricingConfig>;
}

export default function CartHydrator({ initialItems = [], pricing }: CartHydratorProps) {
  const hydrate = useCartStore((state) => state.hydrate);
  const hydratedRef = useRef(false);

  useEffect(() => {
    if (!hydratedRef.current) {
      hydratedRef.current = true;
      hydrate(initialItems, pricing);
    }
  }, [hydrate, initialItems, pricing]);

  return null;
}
