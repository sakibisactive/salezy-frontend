import Link from "next/link";
import type { FooterLinkColumn as FooterLinkColumnData } from '@/templates/first/types';

export interface FooterLinkColumnProps {
  column: FooterLinkColumnData;
}

export function FooterLinkColumn({ column }: FooterLinkColumnProps) {
  const headingId = `footer-${column.id}`;

  return (
    <nav aria-labelledby={headingId} className="flex flex-col items-start gap-3">
      <h2 id={headingId} className="text-base font-bold text-brand">
        {column.title}
      </h2>

      <ul className="flex flex-col items-start gap-3">
        {column.links.map((link) => (
          <li key={link.id} className="flex items-center">
            <Link
              href={link.href}
              className="text-base text-ink-10 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-10"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
