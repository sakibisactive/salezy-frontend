import type { Metadata } from "next";
import SecondSignUpPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/SignUpPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function SignUpRoute() {
  return withLayout(<SecondSignUpPage />, "signUp");
}
