import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/templates/second/types/categories";
import { CATEGORY_ICONS } from "./icons";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const Icon = CATEGORY_ICONS[category.icon] ?? CATEGORY_ICONS.tablet;

  return (
    <Link
      href={category.href}
      className="relative h-[193px] w-full overflow-hidden rounded-xl shadow-[0_8.19px_24.57px_rgba(0,0,0,0.07)] transition-transform hover:scale-[1.01] sm:flex-1"
    >
      <Image
        src={category.imageSrc}
        alt={category.imageAlt}
        fill
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 585px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 flex flex-col justify-end px-[28px] pb-[21px]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="flex h-[48.93px] w-[48.93px] items-center justify-center rounded-xl border-[0.5px] border-brand-strong bg-[#eaf2fe]">
              <Icon className="h-6 w-6 text-brand" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="line-clamp-2 text-lg leading-[27px] font-bold text-white">{category.title}</h3>
              <p className="line-clamp-1 text-xs leading-[18px] text-white/90">{category.subtitle}</p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border-[0.5px] border-white bg-white/[0.12] px-3 py-1.5 text-[10px] leading-[15px] font-semibold text-white shadow-sm">
            {category.productCount} products
          </span>
        </div>
      </div>
    </Link>
  );
}
