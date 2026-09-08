import type { Metadata } from "next";
import SecondCheckoutPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/CheckoutPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function CheckoutRoute() {
  return (
    <SecondLayout>
      <SecondCheckoutPage />
    </SecondLayout>
  );
}
