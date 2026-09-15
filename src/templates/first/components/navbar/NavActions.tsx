"use client";

import Link from "next/link";
import { Icon } from "@/templates/first/components/ui/Icon";
import type { NavAction, NavActionKind } from "@/templates/first/types";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useAuthStore } from "@/store/useAuthStore";
import { routes } from "@/config/routes";

const ACTION_ICONS: Record<
  NavActionKind,
  { src: string; width: number; height: number }
> = {
  favorites: { src: "/first/images/icons/heart.svg", width: 21.5, height: 19.334 },
  cart: { src: "/first/images/icons/cart.svg", width: 32, height: 32 },
  account: { src: "/first/images/icons/user.svg", width: 18.5, height: 23.5 },
};

export interface NavActionsProps {
  actions: NavAction[];
  className?: string;
}

export function NavActions({ actions, className }: NavActionsProps) {
  const cartCount = useCartStore((state) => state.count);
  const wishlistCount = useWishlistStore((state) => state.ids.length);
  const user = useAuthStore((state) => state.user);

  return (
    <div className={`flex items-center gap-3 sm:gap-[18px] ${className ?? ""}`}>
      {actions.map((action) => {
        const icon = ACTION_ICONS[action.kind];
        const count =
          action.kind === "cart"
            ? cartCount
            : action.kind === "favorites"
              ? wishlistCount
              : 0;

        const href =
          action.kind === "account"
            ? (user ? routes.account : routes.signIn)
            : action.href;

        return (
          <Link
            key={action.id}
            href={href}
            aria-label={action.label}
            className="relative flex items-center transition-opacity hover:opacity-70"
          >
            <Icon
              src={icon.src}
              width={icon.width}
              height={icon.height}
              className="size-8"
            />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white shadow-xs">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
