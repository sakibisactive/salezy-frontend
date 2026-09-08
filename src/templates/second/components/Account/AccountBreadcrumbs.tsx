import Breadcrumbs from "@/templates/second/components/ui/Breadcrumbs";

interface AccountBreadcrumbsProps {
  currentPage?: string;
  className?: string;
}

export default function AccountBreadcrumbs({
  currentPage = "My Account",
  className = "",
}: AccountBreadcrumbsProps) {
  return (
    <Breadcrumbs
      currentPage={currentPage}
      showHomeIcon
      separator="slash"
      bgVariant="soft"
      className={className}
    />
  );
}
