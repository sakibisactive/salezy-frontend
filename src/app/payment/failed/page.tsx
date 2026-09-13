import type { Metadata } from "next";
import SecondPaymentFailedPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/PaymentFailedPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function PaymentFailedRoute() {
  return withLayout(<SecondPaymentFailedPage />, "paymentFailed");
}
