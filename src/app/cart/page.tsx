import type { Metadata } from "next";
import SecondCartPage, { generateMetadata as secondGenerateMetadata } from "@/templates/second/pages/CartPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function CartRoute() {
  return (
    <SecondLayout>
      <SecondCartPage />
    </SecondLayout>
  );
}
