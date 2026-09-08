import { NewsletterForm } from "@/templates/first/components/footer/NewsletterForm";
import { Logo } from "@/templates/first/components/navbar/Logo";
import type { FooterBrand } from '@/templates/first/types';

export interface FooterBrandColumnProps {
  brand: FooterBrand;
}

export function FooterBrandColumn({ brand }: FooterBrandColumnProps) {
  return (
    <div className="flex w-full max-w-[303.454px] flex-col items-start">
      <Logo variant="light" />

      <p className="mt-6 text-sm text-white">{brand.tagline}</p>

      <p className="mt-6 font-display text-base leading-[22px] font-semibold text-white">
        {brand.newsletterHeading}
      </p>

      <NewsletterForm
        className="mt-4"
        heading={brand.newsletterHeading}
        placeholder={brand.emailPlaceholder}
        submitLabel={brand.subscribeLabel}
      />
    </div>
  );
}
