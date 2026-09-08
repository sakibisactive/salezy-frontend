import { BestSellingProducts } from "@/templates/first/components/bestsellingproducts/BestSellingProducts";
import { BrandPartners } from "@/templates/first/components/brandpartners/BrandPartners";
import { Categories } from "@/templates/first/components/categories/Categories";
import { Footer } from "@/templates/first/components/footer/Footer";
import { HeroWidgets } from "@/templates/first/components/herowidgets/HeroWidgets";
import { LatestBlogs } from "@/templates/first/components/latestblogs/LatestBlogs";
import { Navbar } from "@/templates/first/components/navbar/Navbar";
import { SubNavbar } from "@/templates/first/components/subnavbar/SubNavbar";
import { Testimonials } from "@/templates/first/components/testimonials/Testimonials";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <SubNavbar />
      <HeroWidgets />
      <Categories />
      <BestSellingProducts />
      <BrandPartners />
      <LatestBlogs />
      <Testimonials />
      <Footer />
    </>
  );
}
