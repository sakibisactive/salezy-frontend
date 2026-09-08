import type { Metadata } from "next";
import SecondTermsPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/TermsPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function TermsRoute() {
  return (
    <SecondLayout>
      <SecondTermsPage />
    </SecondLayout>
  );
}
