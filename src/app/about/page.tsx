import type { Metadata } from "next";
import SecondAboutPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/AboutPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function AboutRoute() {
  return withLayout(<SecondAboutPage />, "about");
}
