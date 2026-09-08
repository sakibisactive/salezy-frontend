import type { Metadata } from "next";
import SecondPaymentPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/PaymentPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function PaymentRoute() {
  return (
    <SecondLayout>
      <SecondPaymentPage />
    </SecondLayout>
  );
}
