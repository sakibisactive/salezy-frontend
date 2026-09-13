import type { Metadata } from "next";
import { getTermsPageData } from "@/templates/second/lib/api/terms";
import TermsBreadcrumbs from "@/templates/second/components/Terms/TermsBreadcrumbs";
import TermsContainer from "@/templates/second/components/Terms/TermsContainer";
import Reviews from "@/templates/second/components/Reviews/Reviews";
import Footer from "@/templates/second/components/Footer/Footer";
import { siteConfig } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTermsPageData();
  return {
    title: data.title,
    description:
      data.header.summary ||
      `Read ${siteConfig.name} Terms & Conditions regarding orders, site usage, shipping, and liability.`,
  };
}

export default async function TermsPage() {
  const data = await getTermsPageData();

  return (
    <div className="flex w-full min-h-screen flex-col bg-surface overflow-x-hidden">
      {/* 1. Sub Navbar Breadcrumbs */}
      <TermsBreadcrumbs currentPage={data.breadcrumbCurrent} />

      {/* 2. Main Terms Layout (Sticky TOC + Content Cards) */}
      <TermsContainer data={data} />

      {/* 3. Customer Reviews Slider */}
      <Reviews />

      {/* 4. Footer */}
      <Footer />
    </div>
  );
}
