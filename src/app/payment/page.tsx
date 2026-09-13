import type { Metadata } from "next";
import SecondPaymentPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/PaymentPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function PaymentRoute() {
  return withLayout(<SecondPaymentPage />, "payment");
}
