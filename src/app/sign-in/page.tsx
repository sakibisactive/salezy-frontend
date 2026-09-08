import type { Metadata } from "next";
import SecondSignInPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/SignInPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function SignInRoute() {
  return (
    <SecondLayout>
      <SecondSignInPage />
    </SecondLayout>
  );
}
