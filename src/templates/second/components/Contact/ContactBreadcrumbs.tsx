import Breadcrumbs from "@/templates/second/components/ui/Breadcrumbs";

interface ContactBreadcrumbsProps {
  currentPage?: string;
  className?: string;
}

export default function ContactBreadcrumbs({
  currentPage = "Contact Us",
  className = "",
}: ContactBreadcrumbsProps) {
  return (
    <Breadcrumbs
      currentPage={currentPage}
      className={className}
      separator="slash"
      bgVariant="soft"
    />
  );
}
