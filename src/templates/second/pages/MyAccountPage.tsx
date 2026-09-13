import { Suspense } from "react";
import type { Metadata } from "next";
import { getAccountPageData } from "@/templates/second/lib/api/account";
import AccountBreadcrumbs from "@/templates/second/components/Account/AccountBreadcrumbs";
import AccountDashboard from "@/templates/second/components/Account/AccountDashboard";
import AccountWishlistSection from "@/templates/second/components/Account/AccountWishlistSection";
import Reviews from "@/templates/second/components/Reviews/Reviews";
import Footer from "@/templates/second/components/Footer/Footer";
import { siteConfig } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getAccountPageData();
  return {
    title: data.title,
    description: `Manage your personal profile, order history, addresses, and wishlist on ${siteConfig.name}.`,
  };
}

export default async function MyAccountPage() {
  const data = await getAccountPageData();

  return (
    <div className="flex w-full min-h-screen flex-col bg-surface overflow-x-hidden">
      {/* 1. Sub Navbar Breadcrumbs */}
      <AccountBreadcrumbs currentPage={data.breadcrumbCurrent} />

      {/* 2. Main Dashboard (Sidebar + Profile / Orders / Addresses / Settings Tabs) */}
      <Suspense
        fallback={
          <div className="w-full min-h-[400px] flex items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand border-t-transparent" />
          </div>
        }
      >
        <AccountDashboard initialData={data} />
      </Suspense>

      {/* 3. Wishlist Showcase Section (Section in Figma design) */}
      <AccountWishlistSection products={data.wishlist} />

      {/* 4. Customer Reviews Slider */}
      <Reviews />

      {/* 5. Footer */}
      <Footer />
    </div>
  );
}
