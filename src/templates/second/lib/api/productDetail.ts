import type { ProductDetailData } from "@/templates/second/types/productDetail";
import { mockProductDetail } from "@/templates/second/lib/mock/productDetail";
import { ALL_PRODUCTS, CATEGORY_CHIPS } from "@/templates/second/lib/mock/categoryListing";

/**
 * Returns dynamic, fully-typed product detail data by slug.
 * Looks up the product in the product catalog to match category, images, pricing, and specs.
 */
export async function getProductDetail(slug?: string): Promise<ProductDetailData> {
  // When real backend is connected:
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${slug}`);
  // if (res.ok) return res.json();

  if (!slug) {
    return mockProductDetail;
  }

  // 1. Look up in the catalog
  const foundProduct = ALL_PRODUCTS.find(
    (p) =>
      p.id === slug ||
      p.href === `/product/${slug}` ||
      p.id.toLowerCase() === slug.toLowerCase()
  );

  if (foundProduct) {
    const categorySlug = (foundProduct as any).category || "phones";
    const activeChip = CATEGORY_CHIPS.find(
      (c) => c.slug === categorySlug || c.id === categorySlug
    );
    const categoryLabel = activeChip?.label || "Products";

    const productImages = [
      {
        id: "img-main",
        src: foundProduct.imageSrc,
        alt: foundProduct.name,
        width: 413,
        height: 516,
      },
      {
        id: "img-thumb-1",
        src: foundProduct.imageSrc,
        alt: `${foundProduct.name} Angle View`,
        width: 250,
        height: 250,
      },
      {
        id: "img-thumb-2",
        src: foundProduct.imageSrc,
        alt: `${foundProduct.name} Detail View`,
        width: 250,
        height: 250,
      },
      {
        id: "img-thumb-3",
        src: foundProduct.imageSrc,
        alt: `${foundProduct.name} Packaging View`,
        width: 250,
        height: 250,
      },
    ];

    return {
      ...mockProductDetail,
      id: foundProduct.id,
      slug: foundProduct.id,
      name: foundProduct.name,
      price: foundProduct.price,
      originalPrice: foundProduct.originalPrice,
      rating: foundProduct.rating,
      reviewCount: foundProduct.reviewCount,
      categoryChips: CATEGORY_CHIPS,
      activeCategoryChipId: activeChip?.id || categorySlug,
      images: productImages,
      breadcrumb: [
        { label: "Home", href: "/", icon: "home" },
        { label: categoryLabel, href: `/category/${categorySlug}` },
        { label: foundProduct.name, href: `/product/${foundProduct.id}` },
      ],
    };
  }

  // 2. Default fallback for arbitrary slugs
  const formattedTitle = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    ...mockProductDetail,
    id: slug,
    slug: slug,
    name: formattedTitle.includes("Iphone")
      ? formattedTitle.replace("Iphone", "iPhone")
      : formattedTitle,
    categoryChips: CATEGORY_CHIPS,
    activeCategoryChipId: "phones",
    breadcrumb: [
      { label: "Home", href: "/", icon: "home" },
      { label: "Products", href: "/category/all" },
      { label: formattedTitle, href: `/product/${slug}` },
    ],
  };
}
