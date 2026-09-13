import type { Metadata } from "next";
import SecondCheckoutPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/CheckoutPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function CheckoutRoute() {
  return withLayout(<SecondCheckoutPage />, "checkout");
}
