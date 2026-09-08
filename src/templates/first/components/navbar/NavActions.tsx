import Link from "next/link";
import { Icon } from "@/templates/first/components/ui/Icon";
import type { NavAction, NavActionKind } from '@/templates/first/types';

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
  return (
    <div className={`flex items-center gap-3 sm:gap-[18px] ${className ?? ""}`}>
      {actions.map((action) => {
        const icon = ACTION_ICONS[action.kind];

        return (
          <Link
            key={action.id}
            href={action.href}
            aria-label={action.label}
            className="flex items-center transition-opacity hover:opacity-70"
          >
            <Icon
              src={icon.src}
              width={icon.width}
              height={icon.height}
              className="size-8"
            />
          </Link>
        );
      })}
    </div>
  );
}
