import type { Metadata } from "next";
import SecondMyAccountPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/MyAccountPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function MyAccountRoute() {
  return (
    <SecondLayout>
      <SecondMyAccountPage />
    </SecondLayout>
  );
}
