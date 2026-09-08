import type { Metadata } from "next";
import SecondAboutPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/AboutPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function AboutRoute() {
  return (
    <SecondLayout>
      <SecondAboutPage />
    </SecondLayout>
  );
}
