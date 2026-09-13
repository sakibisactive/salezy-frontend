import type { Metadata } from "next";
import { getCartPageData } from "@/templates/second/lib/api/cart";
import { getCheckoutPageData } from "@/templates/second/lib/api/checkout";
import StepProgress from "@/templates/second/components/Cart/StepProgress";
import CartHydrator from "@/templates/second/components/Cart/CartHydrator";
import CheckoutAddressForm from "@/templates/second/components/Checkout/CheckoutAddressForm";
import CheckoutOrderSummary from "@/templates/second/components/Checkout/CheckoutOrderSummary";
import Footer from "@/templates/second/components/Footer/Footer";
import { siteConfig } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCheckoutPageData();
  return {
    title: data.title,
    description: data.subtitle || `Enter your delivery address and checkout securely with ${siteConfig.name}.`,
  };
}

export default async function CheckoutPage() {
  const [checkoutData, cartData] = await Promise.all([getCheckoutPageData(), getCartPageData()]);

  return (
    <div className="flex w-full min-h-screen flex-col bg-surface">
      {/* 1. Checkout Step Progress Bar (Step 2: Checkout Active) */}
      {/* Seed the client cart store from the server payload. */}
      <CartHydrator
        initialItems={cartData.initialItems}
        pricing={{
          taxRate: cartData.estimatedTaxRate,
          flatShipping: cartData.estimatedShippingFee,
          freeShippingThreshold: cartData.freeShippingThreshold,
        }}
      />

      <StepProgress currentStepId="step-checkout" steps={checkoutData.steps} />

      {/* 2. Main Checkout Section */}
      <main className="w-full bg-surface px-4 py-6 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-10">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 sm:gap-8">
          {/* Section Heading: Checkout */}
          <h1 className="text-xl sm:text-2xl lg:text-[24px] font-bold text-ink tracking-tight">
            {checkoutData.title}
          </h1>

          {/* Two-Column Layout with flush top alignment */}
          <div className="flex w-full flex-col lg:flex-row items-start gap-8 xl:gap-12">
            {/* Left Column: Address / Shipping Form */}
            <div className="w-full flex-1 min-w-0">
              <CheckoutAddressForm
                returnHref="/cart"
                districts={checkoutData.districts}
              />
            </div>

            {/* Right Column: Order Summary Sidebar */}
            <div className="w-full lg:w-[460px] xl:w-[485px] shrink-0 sticky top-24">
              <CheckoutOrderSummary paymentHref="/payment" />
            </div>
          </div>
        </div>
      </main>

      {/* 3. Footer Section */}
      <Footer />
    </div>
  );
}
