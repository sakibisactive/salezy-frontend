import type { Metadata } from "next";
import SecondSignUpPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/SignUpPage";
import SecondLayout from "@/templates/second/layout";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function SignUpRoute() {
  return (
    <SecondLayout>
      <SecondSignUpPage />
    </SecondLayout>
  );
}
