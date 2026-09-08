import type { NavLink } from "@/templates/second/types/nav";
import CategoriesSidebar, {
  CategorySidebarItem,
} from "@/templates/second/components/ui/CategoriesSidebar";

interface CategoriesMenuProps {
  categories?: (NavLink | CategorySidebarItem)[];
  className?: string;
}

export default function CategoriesMenu({ categories, className }: CategoriesMenuProps) {
  return <CategoriesSidebar categories={categories} className={className} />;
}
