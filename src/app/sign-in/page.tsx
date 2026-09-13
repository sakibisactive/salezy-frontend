import type { Metadata } from "next";
import SecondSignInPage, {
  generateMetadata as secondGenerateMetadata,
} from "@/templates/second/pages/SignInPage";
import { withLayout } from "@/templates/registry";

export async function generateMetadata(): Promise<Metadata> {
  return secondGenerateMetadata();
}

export default async function SignInRoute() {
  return withLayout(<SecondSignInPage />, "signIn");
}
