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

export async function generateMetadata(): Promise<Metadata> {
  const data = await getAboutPageData();
  return {
    title: `${data.hero.title} | Salezy`,
    description:
      data.hero.paragraphs[0] ||
      "Learn more about Salezy, our mission, performance, and expert team.",
  };
}

export default async function AboutPage() {
  const pageData = await getAboutPageData();

  return (
    <div className="flex w-full min-h-screen flex-col bg-surface overflow-x-hidden">
      {/* 1. Sub Navbar Breadcrumbs */}
      <AboutBreadcrumbs currentPage="About" />

      {/* 2. Hero Section (Welcome to Salezy) */}
      <AboutHero data={pageData.hero} />

      {/* 3. What We Provide? (6 Features Grid) */}
      <AboutProvides items={pageData.provides} title="What We Provide?" />

      {/* 4. Our Performance & 3 Pillars */}
      <AboutPerformance data={pageData.performance} />

      {/* 5. Key Statistics Banner */}
      <AboutStats stats={pageData.stats} />

      {/* 6. Meet Our Expert Team */}
      <AboutTeam data={pageData.team} />

      {/* 7. Features / Trust Badges */}
      <TrustBadges />

      {/* 8. Customers Review Section */}
      <Reviews />

      {/* 9. Multi-tier Footer */}
      <Footer />
    </div>
  );
}
