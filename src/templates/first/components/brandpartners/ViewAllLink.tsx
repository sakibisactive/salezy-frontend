import Link from "next/link";
import { Icon } from "@/templates/first/components/ui/Icon";

export interface ViewAllLinkProps {
  href: string;
  label: string;
}

export function ViewAllLink({ href, label }: ViewAllLinkProps) {
  return (
    <Link
      href={href}
      className="flex shrink-0 items-center justify-center gap-2 rounded-sm bg-surface px-3 py-1.5 text-sm font-medium whitespace-nowrap text-brand transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      {label}
      <Icon
        src="/first/images/icons/arrow-right-brand.svg"
        width={20}
        height={20}
        className="size-5"
      />
    </Link>
  );
}
