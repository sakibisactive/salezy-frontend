import type { Metadata } from "next";
import { getPrivacyPageData } from "@/templates/second/lib/api/privacy";
import PrivacyBreadcrumbs from "@/templates/second/components/Privacy/PrivacyBreadcrumbs";
import PrivacyContainer from "@/templates/second/components/Privacy/PrivacyContainer";
import Reviews from "@/templates/second/components/Reviews/Reviews";
import Footer from "@/templates/second/components/Footer/Footer";
import { siteConfig } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPrivacyPageData();
  return {
    title: data.title,
    description:
      data.header.summary ||
      `Read ${siteConfig.name} Privacy Policy regarding data collection, cookies, security, and your user rights.`,
  };
}

export default async function PrivacyPage() {
  const data = await getPrivacyPageData();

  return (
    <div className="flex w-full min-h-screen flex-col bg-surface overflow-x-hidden">
      {/* 1. Sub Navbar Breadcrumbs */}
      <PrivacyBreadcrumbs currentPage={data.breadcrumbCurrent} />

      {/* 2. Main Privacy Layout (Sticky TOC + Content Cards) */}
      <PrivacyContainer data={data} />

      {/* 3. Customer Reviews Slider */}
      <Reviews />

      {/* 4. Footer */}
      <Footer />
    </div>
  );
}
