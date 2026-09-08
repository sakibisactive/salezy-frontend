import Link from "next/link";
import { Icon } from "@/templates/first/components/ui/Icon";
import type { SubNavCategory, SubNavIconKey } from '@/templates/first/types';

const CATEGORY_ICONS: Record<
  SubNavIconKey,
  { src: string; width: number; height: number }
> = {
  phones: { src: "/first/images/icons/cat-phones.svg", width: 13.719, height: 20.75 },
  computers: { src: "/first/images/icons/cat-computers.svg", width: 20, height: 18 },
  "smart-watches": { src: "/first/images/icons/cat-smart-watches.svg", width: 14, height: 20 },
  gaming: { src: "/first/images/icons/cat-gaming.svg", width: 22, height: 14 },
  cameras: { src: "/first/images/icons/cat-cameras.svg", width: 20, height: 18 },
  headphones: { src: "/first/images/icons/cat-headphones.svg", width: 18, height: 18 },
};

export interface SubNavCategoryLinkProps {
  category: SubNavCategory;
}

export function SubNavCategoryLink({ category }: SubNavCategoryLinkProps) {
  const icon = CATEGORY_ICONS[category.icon];

  return (
    <Link
      href={category.href}
      className="flex shrink-0 items-center gap-2 text-base whitespace-nowrap text-white transition-opacity hover:opacity-80"
    >
      <Icon
        src={icon.src}
        width={icon.width}
        height={icon.height}
        className="size-6"
      />
      {category.label}
    </Link>
  );
}
