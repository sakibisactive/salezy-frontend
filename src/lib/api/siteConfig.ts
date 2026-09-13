import { resource } from "@/lib/api/resource";
import { siteConfig, type SiteConfig } from "@/config/site";

/**
 * Site identity served by the backend.
 *
 * Lets a deployment change brand name, currency, locale and support details
 * without a rebuild. Falls back to the env-driven `siteConfig` so the app is
 * fully functional before any such endpoint exists.
 */
export type RemoteSiteConfig = Partial<Omit<SiteConfig, "template">>;

export async function getSiteConfig(): Promise<SiteConfig> {
  const remote = await resource<RemoteSiteConfig>("/site-config", {}, {
    next: { revalidate: 300 },
  });

  // Ignore blank fields so a partial payload cannot erase a working default.
  const overrides = Object.fromEntries(
    Object.entries(remote).filter(([, value]) => typeof value === "string" && value.trim() !== "")
  ) as RemoteSiteConfig;

  return { ...siteConfig, ...overrides };
}
