import type { Metadata } from "next";
import SecondSuccessfulPaymentPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/SuccessfulPaymentPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function SuccessfulPaymentRoute() {
  return withLayout(<SecondSuccessfulPaymentPage />, "paymentSuccess");
}
