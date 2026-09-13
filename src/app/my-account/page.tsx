import type { Metadata } from "next";
import SecondMyAccountPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/MyAccountPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function MyAccountRoute() {
  return withLayout(<SecondMyAccountPage />, "account");
}
