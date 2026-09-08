import type { Metadata } from "next";
import SecondContactPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/ContactPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function ContactRoute() {
  return (
    <SecondLayout>
      <SecondContactPage />
    </SecondLayout>
  );
}
