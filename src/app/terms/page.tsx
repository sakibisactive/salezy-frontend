import type { Metadata } from "next";
import SecondTermsPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/TermsPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function TermsRoute() {
  return withLayout(<SecondTermsPage />, "terms");
}
