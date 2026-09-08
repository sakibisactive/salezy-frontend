import Link from "next/link";
import { Fragment } from "react";
import { SocialLinks } from "@/templates/first/components/footer/SocialLinks";
import type { FooterLegalLink, SocialLink } from '@/templates/first/types';

export interface FooterBottomProps {
  copyrightNotice: string;
  rightsNotice: string;
  legalLinks: FooterLegalLink[];
  socialLinks: SocialLink[];
}

function Separator() {
  return <span className="text-ink-20"> | </span>;
}

export function FooterBottom({
  copyrightNotice,
  rightsNotice,
  legalLinks,
  socialLinks,
}: FooterBottomProps) {
  return (
    <div className="flex w-full flex-col items-start gap-6 border-t-[0.5px] border-surface-200 py-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-display text-base leading-[22px] text-ink-10">
        <span>{copyrightNotice}</span>
        <Separator />
        <span>{rightsNotice}</span>
        {legalLinks.map((link) => (
          <Fragment key={link.id}>
            <Separator />
            <Link
              href={link.href}
              className="text-info underline decoration-solid transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-10"
            >
              {link.label}
            </Link>
          </Fragment>
        ))}
      </p>

      <SocialLinks links={socialLinks} />
    </div>
  );
}
