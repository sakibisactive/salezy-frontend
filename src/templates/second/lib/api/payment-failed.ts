import { apiUrl, API_BASE_URL } from "@/templates/second/lib/api/config";
import { mockPaymentFailedData } from "@/templates/second/lib/mock/payment-failed";
import type { PaymentFailedData } from "@/templates/second/types/payment-failed";

/**
 * Fetches verified error details and troubleshooting steps for a failed payment.
 */
export async function getPaymentFailedData(
  errorCode?: string
): Promise<PaymentFailedData> {
  if (API_BASE_URL && errorCode) {
    try {
      const res = await fetch(apiUrl(`/payment/error/${encodeURIComponent(errorCode)}`), {
        cache: "no-store",
      });
      if (res.ok) {
        return (await res.json()) as PaymentFailedData;
      }
    } catch {
      // Fallback
    }
  }

  return { ...mockPaymentFailedData };
}
