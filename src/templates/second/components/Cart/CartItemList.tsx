"use client";

import { useCartStore } from "@/templates/second/store/useCartStore";
import CartItemCard from "./CartItemCard";
import { EmptyBagIcon } from "./icons";
import EmptyState from "@/templates/second/components/ui/EmptyState";
import { routes } from "@/config/routes";

interface CartItemListProps {
  categoryHref?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionLabel?: string;
  /** Placeholder rows rendered before the client cart is known. */
  skeletonRows?: number;
}

export default function CartItemList({
  categoryHref = routes.category("all"),
  emptyTitle = "Your shopping cart is empty",
  emptyDescription = "Looks like you haven't added any items yet. Explore our featured categories to find great deals.",
  emptyActionLabel = "Start Shopping",
  skeletonRows = 2,
}: CartItemListProps) {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const isHydrated = useCartStore((state) => state.isHydrated);

  // The cart lives in client storage, so the server cannot know it. Show a
  // skeleton rather than claiming the cart is empty and then contradicting it.
  if (!isHydrated) {
    return (
      <div className="flex w-full flex-col gap-4" aria-busy="true" aria-label="Loading cart">
        {Array.from({ length: skeletonRows }).map((_, index) => (
          <div
            key={index}
            className="h-32 w-full animate-pulse rounded-xl border border-border/30 bg-surface-alt"
          />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<EmptyBagIcon className="h-10 w-10 text-muted" />}
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={emptyActionLabel}
        actionHref={categoryHref}
        variant="dashed"
      />
    );
  }

  return (
    <div className="flex w-full flex-col gap-4">
      {items.map((item) => (
        <CartItemCard
          key={item.id}
          item={item}
          onUpdateQuantity={updateQuantity}
          onRemove={removeItem}
        />
      ))}
    </div>
  );
}
