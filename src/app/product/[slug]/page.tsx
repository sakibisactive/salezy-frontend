import type { Metadata } from "next";
import SecondProductPage, { generateMetadata as secondGenerateMetadata } from "@/templates/second/pages/ProductDetailPage";
import SecondLayout from "@/templates/second/layout";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  return secondGenerateMetadata({ params });
}

export default async function ProductPage({ params }: ProductPageProps) {
  return (
    <SecondLayout>
      <SecondProductPage params={params} />
    </SecondLayout>
  );
}
