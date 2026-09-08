import { PartnerCard } from "@/templates/first/components/brandpartners/PartnerCard";
import { ViewAllLink } from "@/templates/first/components/brandpartners/ViewAllLink";
import { SectionHeading } from "@/templates/first/components/ui/SectionHeading";
import { getBrandPartners } from "@/templates/first/lib/api/partnersApi";
import {
  BRAND_PARTNERS_HEADING,
  VIEW_ALL_PARTNERS_LABEL,
} from "@/templates/first/lib/constants";

const HEADING_ID = "our-brand-partners";

export async function BrandPartners() {
  const { partners, viewAllHref } = await getBrandPartners();

  return (
    <section aria-labelledby={HEADING_ID} className="w-full bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 xl:px-0 xl:py-8">
        <div className="flex w-full flex-col items-start gap-8">
          <SectionHeading
            id={HEADING_ID}
            title={BRAND_PARTNERS_HEADING}
            action={
              <ViewAllLink href={viewAllHref} label={VIEW_ALL_PARTNERS_LABEL} />
            }
          />

          <ul className="grid w-full grid-cols-2 gap-x-6 gap-y-8 py-3 -my-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {partners.map((partner) => (
              <li key={partner.id} className="flex">
                <PartnerCard partner={partner} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
