import Breadcrumbs from "@/templates/second/components/ui/Breadcrumbs";

interface PrivacyBreadcrumbsProps {
  currentPage?: string;
  className?: string;
}

export default function PrivacyBreadcrumbs({
  currentPage = "Privacy Policy",
  className = "",
}: PrivacyBreadcrumbsProps) {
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
