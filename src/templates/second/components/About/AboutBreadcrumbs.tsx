import Breadcrumbs from "@/templates/second/components/ui/Breadcrumbs";

interface AboutBreadcrumbsProps {
  currentPage?: string;
  className?: string;
}

export default function AboutBreadcrumbs({
  currentPage = "About",
  className = "",
}: AboutBreadcrumbsProps) {
  return (
    <Breadcrumbs
      currentPage={currentPage}
      className={className}
      separator="slash"
      bgVariant="soft"
    />
  );
}
