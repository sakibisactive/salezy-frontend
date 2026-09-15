import type { Metadata } from "next";
import { getAboutPageData } from "@/templates/second/lib/api/about";
import AboutBreadcrumbs from "@/templates/second/components/About/AboutBreadcrumbs";
import AboutHero from "@/templates/second/components/About/AboutHero";
import AboutProvides from "@/templates/second/components/About/AboutProvides";
import AboutPerformance from "@/templates/second/components/About/AboutPerformance";
import AboutStats from "@/templates/second/components/About/AboutStats";
import AboutTeam from "@/templates/second/components/About/AboutTeam";
import TrustBadges from "@/templates/second/components/TrustBadges/TrustBadges";
import Reviews from "@/templates/second/components/Reviews/Reviews";
import Footer from "@/templates/second/components/Footer/Footer";
import { siteConfig } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getAboutPageData();
  return {
    title: "About Us",
    description:
      data.hero.paragraphs[0] ||
      `Learn more about ${siteConfig.name}, our mission, performance, and expert team.`,
  };
}

export default async function AboutPage() {
  const pageData = await getAboutPageData();

  return (
    <div className="flex w-full min-h-screen flex-col bg-surface overflow-x-hidden">
      <AboutBreadcrumbs currentPage="About" />

      <AboutHero data={pageData.hero} />

      <AboutProvides data={pageData.provides} />

      <AboutPerformance data={pageData.performance} />

      <AboutStats data={pageData.stats} />

      <AboutTeam data={pageData.team} />

      <TrustBadges />

      <Reviews />

      <Footer />
    </div>
  );
}
