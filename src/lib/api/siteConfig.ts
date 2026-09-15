import { resource } from "@/lib/api/resource";
import { siteConfig, type SiteConfig } from "@/config/site";

export type RemoteSiteConfig = Partial<Omit<SiteConfig, "template">>;

export async function getSiteConfig(): Promise<SiteConfig> {
  const remote = await resource<RemoteSiteConfig>("/site-config", {}, {
    next: { revalidate: 300 },
  });

  const overrides = Object.fromEntries(
    Object.entries(remote).filter(([, value]) => typeof value === "string" && value.trim() !== "")
  ) as RemoteSiteConfig;

  return { ...siteConfig, ...overrides };
}
