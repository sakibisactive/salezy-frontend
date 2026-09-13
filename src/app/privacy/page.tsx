import type { Metadata } from "next";
import SecondPrivacyPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/PrivacyPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function PrivacyRoute() {
  return withLayout(<SecondPrivacyPage />, "privacy");
}
