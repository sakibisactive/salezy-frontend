import type { Metadata } from "next";
import { getPaymentFailedData } from "@/templates/second/lib/api/payment-failed";
import StepProgress from "@/templates/second/components/Cart/StepProgress";
import { getCheckoutSteps } from "@/templates/second/lib/api/cart";
import PaymentOrderReview from "@/templates/second/components/Payment/PaymentOrderReview";
import PaymentForm from "@/templates/second/components/Payment/PaymentForm";
import FailedPaymentCard from "@/templates/second/components/PaymentResult/FailedPaymentCard";
import Footer from "@/templates/second/components/Footer/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPaymentFailedData();
  return {
    title: data.title,
    description: data.subtitle || "We were unable to process your payment transaction.",
  };
}

export default async function PaymentFailedPage() {
  const [pageData, steps] = await Promise.all([getPaymentFailedData(), getCheckoutSteps()]);

  return (
    <div className="relative flex w-full min-h-screen flex-col bg-surface">
      {/* 1. Step Progress (Payment Step) */}
      <StepProgress currentStepId="step-payment" steps={steps} />

      {/* 2. Main Payment Page Layout in the background */}
      <main className="w-full bg-surface px-4 py-6 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-10">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 sm:gap-8">
          <h1 className="text-xl sm:text-2xl lg:text-[24px] font-bold text-ink tracking-tight">
            Payment
          </h1>

          <div className="flex w-full flex-col lg:flex-row items-start gap-8 xl:gap-12">
            <div className="w-full flex-1 min-w-0 pointer-events-none select-none">
              <PaymentOrderReview returnHref="/checkout" />
            </div>
            <div className="w-full lg:w-[460px] xl:w-[485px] shrink-0 pointer-events-none select-none">
              <PaymentForm backHref="/checkout" />
            </div>
          </div>
        </div>
      </main>

      {/* 3. Full-Page Dark Overlay with Centered Failed Payment Card */}
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 animate-fade-in overflow-y-auto">
        <FailedPaymentCard initialData={pageData} homeHref="/" retryHref="/payment" />
      </div>

      {/* 4. Footer in the background */}
      <Footer />
    </div>
  );
}
