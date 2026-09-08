import type { Metadata } from "next";
import { getPaymentPageData } from "@/templates/second/lib/api/payment";
import StepProgress from "@/templates/second/components/Cart/StepProgress";
import PaymentOrderReview from "@/templates/second/components/Payment/PaymentOrderReview";
import PaymentForm from "@/templates/second/components/Payment/PaymentForm";
import Footer from "@/templates/second/components/Footer/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPaymentPageData();
  return {
    title: `${data.title} | Salezy`,
    description: data.subtitle || "Complete your payment securely with Salezy.",
  };
}

export default async function PaymentPage() {
  const paymentData = await getPaymentPageData();

  return (
    <div className="flex w-full min-h-screen flex-col bg-surface">
      {/* 1. Checkout Step Progress Bar (Step 3: Payment Active) */}
      <StepProgress currentStepId="step-payment" steps={paymentData.steps} />

      {/* 2. Main Payment Section */}
      <main className="w-full bg-surface px-4 py-6 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-10">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 sm:gap-8">
          {/* Section Heading: Payment */}
          <h1 className="text-xl sm:text-2xl lg:text-[24px] font-bold text-ink tracking-tight">
            {paymentData.title}
          </h1>

          {/* Two-Column Layout with flush top alignment */}
          <div className="flex w-full flex-col lg:flex-row items-start gap-8 xl:gap-12">
            {/* Left Column: Order Summary & Shipping Review */}
            <div className="w-full flex-1 min-w-0">
              <PaymentOrderReview returnHref="/checkout" />
            </div>

            {/* Right Column: Payment Form & Card Mockup */}
            <div className="w-full lg:w-[460px] xl:w-[485px] shrink-0 sticky top-24">
              <PaymentForm backHref="/checkout" />
            </div>
          </div>
        </div>
      </main>

      {/* 3. Footer Section */}
      <Footer />
    </div>
  );
}
