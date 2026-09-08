import Breadcrumbs from "@/templates/second/components/ui/Breadcrumbs";

interface TermsBreadcrumbsProps {
  currentPage?: string;
  className?: string;
}

export default function TermsBreadcrumbs({
  currentPage = "Terms & Conditions",
  className = "",
}: TermsBreadcrumbsProps) {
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
