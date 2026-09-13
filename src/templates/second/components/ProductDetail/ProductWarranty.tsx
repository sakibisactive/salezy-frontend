import type { ProductWarrantyInfo } from "@/templates/second/types/productDetail";
import { GuaranteeIcon, DeliveryIcon } from "@/templates/second/components/ProductDetail/icons";
import { siteConfig } from "@/config/site";

interface ProductWarrantyProps {
  warranty: ProductWarrantyInfo;
}

export default function ProductWarranty({ warranty }: ProductWarrantyProps) {
  if (!warranty) return null;

  return (
    <div className="flex w-full flex-col gap-6 rounded-2xl border border-border/30 bg-surface p-6 sm:p-8 lg:p-10">
      <h3 className="text-xl font-bold text-ink sm:text-2xl">Warranty & Return Policy</h3>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Warranty summary card */}
        <div className="flex flex-col gap-3 rounded-xl border border-border/20 bg-surface-muted/30 p-5">
          <div className="flex items-center gap-2.5 text-brand">
            <GuaranteeIcon className="h-6 w-6" />
            <h4 className="font-bold text-ink">{warranty.warrantyPeriod}</h4>
          </div>
          <p className="text-xs text-body sm:text-sm">
            All devices sold through {siteConfig.name} are 100% genuine and covered by official manufacturer warranties.
          </p>
        </div>

        {/* Return policy card */}
        <div className="flex flex-col gap-3 rounded-xl border border-border/20 bg-surface-muted/30 p-5">
          <div className="flex items-center gap-2.5 text-brand">
            <DeliveryIcon className="h-6 w-6" />
            <h4 className="font-bold text-ink">{warranty.returnPolicy}</h4>
          </div>
          <p className="text-xs text-body sm:text-sm">
            Not completely satisfied? Return in original packaging within 30 days for a full refund or exchange.
          </p>
        </div>
      </div>

      {/* Coverage list */}
      <div className="flex flex-col gap-3">
        <h4 className="text-base font-bold text-ink">What is Covered</h4>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {warranty.coverage.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-xs text-body sm:text-sm">
              <span className="text-brand font-bold">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Claim process */}
      <div className="flex flex-col gap-3 border-t border-border/20 pt-4">
        <h4 className="text-base font-bold text-ink">How to Claim Warranty</h4>
        <ol className="flex flex-col gap-2">
          {warranty.claimProcess.map((step, index) => (
            <li key={index} className="flex items-start gap-2.5 text-xs text-body sm:text-sm">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-bold text-brand">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
