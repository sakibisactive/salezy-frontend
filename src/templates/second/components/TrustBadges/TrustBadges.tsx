import { getTrustBadgesData } from "@/templates/second/lib/api/trustBadges";
import type { TrustBadgesData } from "@/templates/second/types/trustBadges";
import FeatureCard from "./FeatureCard";

interface TrustBadgesProps {
  /** Inject data to reuse this section anywhere; omit to self-fetch. */
  data?: TrustBadgesData;
  className?: string;
}

export default async function TrustBadges({ data, className = "" }: TrustBadgesProps) {
  const { badges } = data ?? (await getTrustBadgesData());
  if (!badges.length) return null;

  return (
    <section
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] ${className}`.trim()}
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {badges.map((badge) => (
          <FeatureCard key={badge.id} badge={badge} />
        ))}
      </div>
    </section>
  );
}
