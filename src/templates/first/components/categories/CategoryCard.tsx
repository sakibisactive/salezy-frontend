import Link from "next/link";
import { Icon } from "@/templates/first/components/ui/Icon";
import type { Category, CategoryIconKey } from '@/templates/first/types';

const CATEGORY_ICONS: Record<CategoryIconKey, string> = {
  phones: "/first/images/categories/phones.svg",
  "smart-watches": "/first/images/categories/smart-watches.svg",
  cameras: "/first/images/categories/cameras.svg",
  headphones: "/first/images/categories/headphones.svg",
  computers: "/first/images/categories/computers.svg",
  gaming: "/first/images/categories/gaming.svg",
};

const ICON_SIZE = 51.923;

export interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={category.href}
      className="flex h-[132px] w-full flex-col items-center justify-center gap-2 rounded-xl border border-brand/20 bg-ink-10 p-4 shadow-card transition-all hover:border-brand hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <Icon
        src={CATEGORY_ICONS[category.icon]}
        width={ICON_SIZE}
        height={ICON_SIZE}
        className="size-[51.923px]"
      />
      <span className="text-center text-base text-ink-black">
        {category.label}
      </span>
    </Link>
  );
}
