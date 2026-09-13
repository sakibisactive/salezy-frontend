import type { Metadata } from "next";
import AuthCollage from "@/templates/second/components/Auth/AuthCollage";
import SignUpForm from "@/templates/second/components/Auth/SignUpForm";
import Footer from "@/templates/second/components/Footer/Footer";
import { siteConfig } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Sign Up",
    description: `Create your ${siteConfig.name} account to start shopping genuine tech, laptops, and gadgets.`,
  };
}

export default function SignUpPage() {
  return (
    <div className="flex w-full min-h-screen flex-col bg-surface overflow-x-hidden">
      {/* Main Authentication Container */}
      <main className="w-full flex-1 flex items-center justify-center px-4 py-10 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] lg:py-16">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center lg:justify-between gap-10 xl:gap-16">
          {/* Left: Lifestyle Collage Banner */}
          <AuthCollage />

          {/* Right: Sign Up Card */}
          <div className="flex flex-1 items-center justify-center w-full lg:max-w-[590px]">
            <SignUpForm />
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
