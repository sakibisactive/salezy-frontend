import type { Metadata } from "next";
import { getContactPageData } from "@/templates/second/lib/api/contact";
import ContactBreadcrumbs from "@/templates/second/components/Contact/ContactBreadcrumbs";
import ContactHero from "@/templates/second/components/Contact/ContactHero";
import ContactMap from "@/templates/second/components/Contact/ContactMap";
import ContactLocations from "@/templates/second/components/Contact/ContactLocations";
import ContactFormSection from "@/templates/second/components/Contact/ContactFormSection";
import AboutTeam from "@/templates/second/components/About/AboutTeam";
import TrustBadges from "@/templates/second/components/TrustBadges/TrustBadges";
import Reviews from "@/templates/second/components/Reviews/Reviews";
import Footer from "@/templates/second/components/Footer/Footer";
import { siteConfig } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getContactPageData();
  return {
    title: "Contact Us",
    description:
      data.hero.paragraphs[0] ||
      `Contact ${siteConfig.name} support, visit our offices, or drop us a message.`,
  };
}

export default async function ContactPage() {
  const pageData = await getContactPageData();

  return (
    <div className="flex w-full min-h-screen flex-col bg-surface overflow-x-hidden">
      <ContactBreadcrumbs currentPage="Contact Us" />

      <ContactHero data={pageData.hero} />

      <ContactMap data={pageData.map} />

      <ContactLocations locations={pageData.locations} />

      <ContactFormSection
        badge={pageData.formBadge}
        headline={pageData.formHeadline}
        subtitle={pageData.formSubtitle}
        bannerImage={pageData.bannerImage}
      />

      {pageData.team && <AboutTeam data={pageData.team} />}

      <TrustBadges />

      <Reviews />

      <Footer />
    </div>
  );
}
