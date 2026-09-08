import type { Metadata } from "next";
import SecondPrivacyPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/PrivacyPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function PrivacyRoute() {
  return (
    <SecondLayout>
      <SecondPrivacyPage />
    </SecondLayout>
  );
}
