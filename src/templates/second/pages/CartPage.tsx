import type { Metadata } from "next";
import { getCartPageData } from "@/templates/second/lib/api/cart";
import StepProgress from "@/templates/second/components/Cart/StepProgress";
import CartHydrator from "@/templates/second/components/Cart/CartHydrator";
import CartItemList from "@/templates/second/components/Cart/CartItemList";
import OrderSummary from "@/templates/second/components/Cart/OrderSummary";
import CartRelatedProducts from "@/templates/second/components/Cart/CartRelatedProducts";
import TrustBadges from "@/templates/second/components/TrustBadges/TrustBadges";
import Reviews from "@/templates/second/components/Reviews/Reviews";
import Footer from "@/templates/second/components/Footer/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCartPageData();
  return {
    title: data.title,
    description: data.subtitle || "Review your shopping cart and proceed to checkout with fast, secure delivery.",
  };
}

export default async function CartPage() {
  const cartData = await getCartPageData();

  return (
    <div className="flex w-full min-h-screen flex-col bg-surface">
      <CartHydrator
        initialItems={cartData.initialItems}
        pricing={{
          taxRate: cartData.estimatedTaxRate,
          flatShipping: cartData.estimatedShippingFee,
          freeShippingThreshold: cartData.freeShippingThreshold,
        }}
      />

      <StepProgress currentStepId="step-cart" steps={cartData.steps} />

      <main className="w-full bg-surface px-4 py-6 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-10">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 sm:gap-8">
          <h1 className="text-xl sm:text-2xl lg:text-[24px] font-bold text-ink tracking-tight">
            {cartData.title}
          </h1>

          <div className="flex w-full flex-col lg:flex-row items-start gap-8 xl:gap-12">
            <div className="w-full flex-1 min-w-0">
              <CartItemList />
            </div>

            <div className="w-full lg:w-[480px] xl:w-[520px] shrink-0 sticky top-24">
              <OrderSummary checkoutHref="/checkout" />
            </div>
          </div>
        </div>
      </main>

      <CartRelatedProducts products={cartData.relatedProducts} />

      <TrustBadges />

      <Reviews />

      <Footer />
    </div>
  );
}
