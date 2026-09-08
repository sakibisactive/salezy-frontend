import type { Metadata } from "next";
import SecondPaymentFailedPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/PaymentFailedPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function PaymentFailedRoute() {
  return (
    <SecondLayout>
      <SecondPaymentFailedPage />
    </SecondLayout>
  );
}
