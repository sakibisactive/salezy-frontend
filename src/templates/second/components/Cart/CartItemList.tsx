"use client";

import { useCartStore } from "@/templates/second/store/useCartStore";
import CartItemCard from "./CartItemCard";
import { EmptyBagIcon } from "./icons";
import EmptyState from "@/templates/second/components/ui/EmptyState";

interface CartItemListProps {
  categoryHref?: string;
}

export default function CartItemList({
  categoryHref = "/category/phones",
}: CartItemListProps) {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const resetToDefault = useCartStore((state) => state.resetToDefault);

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<EmptyBagIcon className="h-10 w-10 text-muted" />}
        title="Your shopping cart is empty"
        description="Looks like you haven't added any items yet. Explore our featured categories to find great deals!"
        actionLabel="Start Shopping"
        actionHref={categoryHref}
        secondaryActionLabel="Restore Sample Items"
        onSecondaryAction={resetToDefault}
        variant="dashed"
      />
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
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
