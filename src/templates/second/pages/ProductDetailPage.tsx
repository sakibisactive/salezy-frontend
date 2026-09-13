import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductDetail } from "@/templates/second/lib/api/productDetail";
import CategoryBreadcrumb from "@/templates/second/components/CategoryListing/CategoryBreadcrumb";
import CategoryChipStrip from "@/templates/second/components/ui/CategoryChipStrip";
import ProductGallery from "@/templates/second/components/ProductDetail/ProductGallery";
import ProductInfo from "@/templates/second/components/ProductDetail/ProductInfo";
import ProductTabs from "@/templates/second/components/ProductDetail/ProductTabs";
import RelatedProducts from "@/templates/second/components/ProductDetail/RelatedProducts";
import TrustBadges from "@/templates/second/components/TrustBadges/TrustBadges";
import Reviews from "@/templates/second/components/Reviews/Reviews";
import Footer from "@/templates/second/components/Footer/Footer";
import { pageTitle } from "@/config/site";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductDetail(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: pageTitle(product.name),
      description: product.shortDescription,
      images: product.images[0]?.src ? [product.images[0].src] : [],
    },
  };
}

export default async function SecondProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductDetail(slug);
  if (!product) notFound();

  return (
    <div className="w-full">
      <h1 className="sr-only">{pageTitle(product.name)}</h1>

      {/* Breadcrumbs */}
      <CategoryBreadcrumb items={product.breadcrumb} />

      {/* Category Icons Quick-Navigation Strip */}
      <CategoryChipStrip
        chips={product.categoryChips}
        activeChipId={product.activeCategoryChipId}
      />

      {/* Main Product Hero / Gallery & Info Section */}
      <section className="w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-12 lg:py-16">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
          {/* Left Column: Gallery */}
          <div className="w-full lg:w-1/2">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Right Column: Purchasing & Specifications */}
          <div className="w-full lg:w-1/2">
            <ProductInfo product={product} />
          </div>
        </div>
      </section>

      {/* Product Deep Tabs (Specs, Description, Warranty, Reviews) */}
      <ProductTabs product={product} />

      {/* Related Products Carousel / Grid */}
      <RelatedProducts products={product.relatedProducts} />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Customer Testimonials Carousel */}
      <Reviews />

      {/* Footer */}
      <Footer />
    </div>
  );
}
