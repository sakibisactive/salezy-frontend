import { apiClient } from "@/templates/second/lib/api/client";
import { initialPaymentPageData } from "@/templates/second/lib/mock/payment";
import type {
  PaymentPageData,
  PaymentTransactionResult,
  CreditCardFormData,
} from "@/templates/second/types/payment";

/**
 * Fetches payment configuration, methods, and default state.
 */
export async function getPaymentPageData(): Promise<PaymentPageData> {
  const res = await apiClient<PaymentPageData>("/payment/config", {
    next: { revalidate: 60 },
  } as any);

  if (res.ok && res.data) {
    return res.data;
  }

  return { ...initialPaymentPageData };
}

/**
 * Executes a payment transaction via payment gateway.
 */
export async function processPaymentTransaction(
  orderId: string,
  paymentMethod: string,
  paymentDetails?: Partial<CreditCardFormData>
): Promise<PaymentTransactionResult> {
  const apiRes = await apiClient<PaymentTransactionResult>("/payment/charge", {
    method: "POST",
    body: JSON.stringify({
      orderId,
      paymentMethod,
      paymentDetails,
    }),
    idempotencyKey: `pay_${orderId}_${Date.now()}`,
    timeoutMs: 8000,
  });

  // If a real backend was targeted
  if (apiRes.error !== "MOCK_MODE_ACTIVE") {
    if (apiRes.ok && apiRes.data) {
      return apiRes.data;
    }
    return {
      success: false,
      orderId,
      message: apiRes.error || "Payment transaction was declined.",
    };
  }

  // Responsive processing simulation (600ms) so user sees the "Processing..." state smoothly
  await new Promise((resolve) => setTimeout(resolve, 600));

  // Test failure simulation: if CVV is 000 or card ends with 0002 / 0000
  const cleanCard = paymentDetails?.cardNumber?.replace(/\s+/g, "") || "";
  if (paymentDetails?.cvv === "000" || cleanCard.endsWith("0002") || cleanCard.endsWith("0000")) {
    return {
      success: false,
      orderId: orderId || `SLZ-${Math.floor(100000 + Math.random() * 900000)}`,
      message: "Unfortunately we have an issue with your payment, try again later.",
    };
  }

  // Local simulated success
  return {
    success: true,
    transactionId: `TXN-${Date.now().toString().slice(-8)}`,
    orderId: orderId || `SLZ-${Math.floor(100000 + Math.random() * 900000)}`,
    message: "Payment authorized successfully!",
  };
}
