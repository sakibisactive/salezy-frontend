import Link from "next/link";
import { Icon } from "@/templates/first/components/ui/Icon";
import { SOCIAL_LINKS_LABEL } from "@/templates/first/lib/constants";
import type { SocialLink, SocialNetwork } from '@/templates/first/types';

const GLYPHS: Record<SocialNetwork, string> = {
  facebook: "/first/images/icons/social-facebook.svg",
  twitter: "/first/images/icons/social-twitter.svg",
  instagram: "/first/images/icons/social-instagram.svg",
  linkedin: "/first/images/icons/social-linkedin.svg",
  youtube: "/first/images/icons/social-youtube.svg",
};

export interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
}

export function SocialLinks({ links, className }: SocialLinksProps) {
  return (
    <ul
      aria-label={SOCIAL_LINKS_LABEL}
      className={`flex items-start gap-4 ${className ?? ""}`}
    >
      {links.map((link) => (
        <li key={link.id} className="flex">
          <Link
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
            className="flex transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-10"
          >
            <Icon
              src={GLYPHS[link.network]}
              width={24}
              height={24}
              className="size-6"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
