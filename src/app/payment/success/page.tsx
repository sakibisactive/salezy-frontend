import type { Metadata } from "next";
import SecondSuccessfulPaymentPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/SuccessfulPaymentPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function SuccessfulPaymentRoute() {
  return (
    <SecondLayout>
      <SecondSuccessfulPaymentPage />
    </SecondLayout>
  );
}
