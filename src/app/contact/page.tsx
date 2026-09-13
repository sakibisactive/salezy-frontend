import type { Metadata } from "next";
import SecondContactPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/ContactPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function ContactRoute() {
  return withLayout(<SecondContactPage />, "contact");
}
