export type TrustBadgeIcon = "delivery" | "return" | "payment" | "support";

export interface TrustBadge {
  id: string;
  title: string;
  description: string;
  icon: TrustBadgeIcon;
}

export interface TrustBadgesData {
  badges: TrustBadge[];
}
