import Link from "next/link";
import { getFooterData } from "@/templates/second/lib/api/footer";
import type { FooterData } from "@/templates/second/types/footer";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import FooterLinkColumn from "./FooterLinkColumn";
import SocialButtons from "./SocialButtons";

interface FooterProps {
  data?: FooterData;
  className?: string;
}

export default async function Footer({ data, className = "" }: FooterProps) {
  const {
    description,
    newsletterHeading,
    newsletterPlaceholder,
    linkColumns,
    socialLinks,
    copyright,
    legalLinks,
  } = data ?? (await getFooterData());

  return (
    <footer className={`w-full border-t border-dashed border-white/20 bg-ink-soft ${className}`.trim()}>
      {/* Top Row: Brand & Newsletter */}
      <div className="w-full px-4 pt-12 pb-10 sm:px-8 md:px-12 lg:px-16 xl:px-[120px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex w-full max-w-[560px] flex-col items-start gap-4">
            <Logo />
            <p className="text-sm leading-relaxed text-border sm:text-[15px]">{description}</p>
          </div>

          {newsletterHeading && (
            <div className="flex w-full flex-col gap-3 lg:w-[360px]">
              <h3 className="text-base font-bold text-white sm:text-lg">{newsletterHeading}</h3>
              <NewsletterForm placeholder={newsletterPlaceholder} />
            </div>
          )}
        </div>
      </div>

      {/* Middle Row: Links & Social — renders every column the API returns. */}
      <div className="w-full px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-start">
          <div className="flex flex-col gap-8 sm:flex-row sm:flex-wrap sm:gap-14 lg:gap-20">
            {linkColumns.map((column) => (
              <FooterLinkColumn key={column.heading} column={column} />
            ))}
          </div>

          <div className="flex shrink-0 items-center">
            <SocialButtons socialLinks={socialLinks} />
          </div>
        </div>
      </div>

      {/* Bottom Row: Copyright & Legal */}
      <div className="w-full border-t border-dashed border-white/20 px-4 py-6 sm:px-8 md:px-12 lg:px-16 xl:px-[120px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 text-xs text-border sm:flex-row">
          <span>{copyright}</span>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
