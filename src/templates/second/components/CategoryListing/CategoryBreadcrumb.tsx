import Breadcrumbs from "@/templates/second/components/ui/Breadcrumbs";
import type { CategoryBreadcrumbItem } from "@/templates/second/types/categoryListing";

export default function CategoryBreadcrumb({ items }: { items: CategoryBreadcrumbItem[] }) {
  return (
    <Breadcrumbs
      items={items}
      separator="chevron"
      bgVariant="pale"
    />
  );
}
