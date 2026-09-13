import { siteConfig } from "@/config/site";
import HeroBanner from "@/templates/second/components/HeroBanner/HeroBanner";
import TrustBadges from "@/templates/second/components/TrustBadges/TrustBadges";
import Categories from "@/templates/second/components/Categories/Categories";
import BestSelling from "@/templates/second/components/BestSelling/BestSelling";
import PromoBanner from "@/templates/second/components/PromoBanner/PromoBanner";
import OurProducts from "@/templates/second/components/OurProducts/OurProducts";
import NewArrival from "@/templates/second/components/NewArrival/NewArrival";
import BrandPartners from "@/templates/second/components/BrandPartners/BrandPartners";
import Blogs from "@/templates/second/components/Blogs/Blogs";
import Reviews from "@/templates/second/components/Reviews/Reviews";
import Footer from "@/templates/second/components/Footer/Footer";

export default function Home() {
  return (
    <div>
      <h1 className="sr-only">
        {siteConfig.name} — {siteConfig.tagline}
      </h1>
      <HeroBanner />
      <TrustBadges />
      <Categories />
      <BestSelling />
      <PromoBanner />
      <OurProducts />
      <NewArrival />
      <BrandPartners />
      <Blogs />
      <Reviews />
      <Footer />
    </div>
  );
}
