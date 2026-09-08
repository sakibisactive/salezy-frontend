import type { PaymentFailedData } from "@/templates/second/types/payment-failed";

export const mockPaymentFailedData: PaymentFailedData = {
  title: "Payment Failed",
  subtitle: "We were unable to process your payment transaction.",
  message: "Unfortunately we have an issue with your payment, try again later.",
  errorCode: "ERR_PAYMENT_DECLINED",
  retryHref: "/payment",
  homeHref: "/",
};
