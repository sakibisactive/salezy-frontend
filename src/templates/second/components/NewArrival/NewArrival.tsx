import SectionHeader from "@/templates/second/components/ui/SectionHeader";
import { getNewArrivalData } from "@/templates/second/lib/api/newArrival";
import type { FeaturedProduct, NewArrivalProps } from "@/templates/second/types/newArrival";
import FeaturedCard from "./FeaturedCard";

export default async function NewArrival({
  data,
  eyebrow: propEyebrow,
  heading: propHeading,
  actionLabel: propActionLabel,
  actionHref: propActionHref,
  products: propProducts,
  className = "",
}: NewArrivalProps = {}) {
  // If data or products provided via props, use them; otherwise fetch canonical data
  const defaultData = !data && !propProducts ? await getNewArrivalData() : undefined;

  const eyebrow = propEyebrow ?? data?.eyebrow ?? defaultData?.eyebrow ?? "Featured";
  const heading = propHeading ?? data?.heading ?? defaultData?.heading ?? "New Arrival";
  const actionLabel = propActionLabel ?? data?.actionLabel ?? defaultData?.actionLabel;
  const actionHref = propActionHref ?? data?.actionHref ?? defaultData?.actionHref;
  const rawProducts = propProducts ?? data?.products ?? defaultData?.products ?? [];

  // Auto-allocate bento sizes if items don't have explicit size
  const hasExplicitSizes = rawProducts.some((p) => p.size);
  const products: FeaturedProduct[] = hasExplicitSizes
    ? rawProducts
    : rawProducts.map((p, idx) => {
        if (idx === 0) return { ...p, size: "large" as const };
        if (idx === 1) return { ...p, size: "wide" as const };
        return { ...p, size: "small" as const };
      });

  const largeProducts = products.filter((p) => p.size === "large");
  const wideProduct = products.find((p) => p.size === "wide");
  const smallProducts = products.filter((p) => p.size === "small");

  return (
    <section className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16 ${className}`.trim()}>
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader
          eyebrow={eyebrow}
          heading={heading}
          actionLabel={actionLabel}
          actionHref={actionHref}
        />

        <div className="flex flex-col gap-4 lg:flex-row lg:gap-[30px]">
          {largeProducts.length > 0 && (
            <div className="flex flex-col gap-4 lg:flex-1 lg:gap-[30px]">
              {largeProducts.map((product) => (
                <FeaturedCard key={product.id} product={product} />
              ))}
            </div>
          )}
          {(wideProduct || smallProducts.length > 0) && (
            <div className="flex flex-col gap-4 lg:flex-1 lg:gap-[30px]">
              {wideProduct && <FeaturedCard product={wideProduct} />}
              {smallProducts.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[31px]">
                  {smallProducts.map((product) => (
                    <FeaturedCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
