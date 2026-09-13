import { FooterBottom } from "@/templates/first/components/footer/FooterBottom";
import { FooterBrandColumn } from "@/templates/first/components/footer/FooterBrandColumn";
import { FooterLinkColumn } from "@/templates/first/components/footer/FooterLinkColumn";
import { InstagramFeed } from "@/templates/first/components/footer/InstagramFeed";
import { getFooterContent } from "@/templates/first/lib/api/footerApi";
import type { FooterContent } from "@/templates/first/types";

interface FooterProps {
  data?: FooterContent;
}

export async function Footer({ data }: FooterProps = {}) {
  const {
    brand,
    columns,
    instagram,
    copyrightNotice,
    rightsNotice,
    legalLinks,
    socialLinks,
  } = data ?? (await getFooterContent());

  return (
    <footer className="w-full bg-brand-navy">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 xl:px-0 xl:py-16">
        <div className="flex w-full flex-col items-start gap-16">

          <div className="grid w-full grid-cols-1 gap-10 sm:grid-cols-2 xl:flex xl:items-start xl:justify-between xl:gap-8">
            <FooterBrandColumn brand={brand} />

            {columns.map((column) => (
              <FooterLinkColumn key={column.id} column={column} />
            ))}

            <InstagramFeed feed={instagram} />
          </div>

          <FooterBottom
            copyrightNotice={copyrightNotice}
            rightsNotice={rightsNotice}
            legalLinks={legalLinks}
            socialLinks={socialLinks}
          />
        </div>
      </div>
    </footer>
  );
}
