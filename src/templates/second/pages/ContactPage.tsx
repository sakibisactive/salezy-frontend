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
      {/* 1. Sub Navbar Breadcrumbs */}
      <ContactBreadcrumbs currentPage="Contact Us" />

      {/* 2. Hero Section (How can help you ?) */}
      <ContactHero data={pageData.hero} />

      {/* 3. Interactive Location Map */}
      <ContactMap data={pageData.map} />

      {/* 4. Branch Location Cards (Office, Studio, Shop) */}
      <ContactLocations locations={pageData.locations} />

      {/* 5. Drop Us a Line (Contact Form & Graphic) */}
      <ContactFormSection
        badge={pageData.formBadge}
        headline={pageData.formHeadline}
        subtitle={pageData.formSubtitle}
        bannerImage={pageData.bannerImage}
      />

      {/* 6. Meet Our Expert Team (Section 6 in Figma) */}
      {pageData.team && <AboutTeam data={pageData.team} />}

      {/* 7. Features / Trust Badges */}
      <TrustBadges />

      {/* 8. Customers Review Section */}
      <Reviews />

      {/* 9. Multi-tier Footer */}
      <Footer />
    </div>
  );
}
