import type { TrustBadgesData } from "@/templates/second/types/trustBadges";
import { TRUST_BADGES_DATA } from "@/templates/second/lib/mock/trustBadges";

export async function getTrustBadgesData(): Promise<TrustBadgesData> {
    return TRUST_BADGES_DATA;
}
