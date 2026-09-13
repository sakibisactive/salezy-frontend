import { resource } from "@/lib/api/resource";
import type { TrustBadgesData } from "@/templates/second/types/trustBadges";
import { TRUST_BADGES_DATA } from "@/templates/second/lib/mock/trustBadges";

export async function getTrustBadgesData(): Promise<TrustBadgesData> {
  return resource<TrustBadgesData>("/sections/trust-badges", TRUST_BADGES_DATA, {
    validate: (data) => Array.isArray(data.badges),
  });
}
