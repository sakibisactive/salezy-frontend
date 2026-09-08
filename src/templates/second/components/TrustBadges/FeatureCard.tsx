import type { TrustBadge } from "@/templates/second/types/trustBadges";
import { DeliveryIcon, PaymentIcon, ReturnIcon, SupportIcon } from "./icons";

const ICONS = {
  delivery: DeliveryIcon,
  return: ReturnIcon,
  payment: PaymentIcon,
  support: SupportIcon,
};

interface FeatureCardProps {
  badge: TrustBadge;
}

export default function FeatureCard({ badge }: FeatureCardProps) {
  const Icon = ICONS[badge.icon] ?? DeliveryIcon;

  return (
    <div className="flex flex-1 items-center gap-3 rounded-xl border-[0.5px] border-brand/40 bg-surface p-4 lg:min-w-0 lg:flex-initial">
      <Icon className="h-12 w-12 shrink-0" />
      <div className="flex min-w-0 flex-col">
        <span className="text-base leading-6 font-semibold uppercase text-ink">
          {badge.title}
        </span>
        <span className="text-sm leading-[21px] text-body">{badge.description}</span>
      </div>
    </div>
  );
}
