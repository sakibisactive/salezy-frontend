import type { Metadata } from "next";
import SecondCartPage, { generateMetadata as secondGenerateMetadata } from "@/templates/second/pages/CartPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function CartRoute() {
  return withLayout(<SecondCartPage />, "cart");
}
