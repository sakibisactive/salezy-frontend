import { apiUrl, API_BASE_URL } from "@/templates/second/lib/api/config";
import { initialSuccessfulPaymentPageData } from "@/templates/second/lib/mock/payment-result";
import type { SuccessfulPaymentPageData } from "@/templates/second/types/payment-result";

/**
 * Fetches verified receipt details for a completed transaction.
 */
export async function getSuccessfulPaymentData(
  transactionId?: string
): Promise<SuccessfulPaymentPageData> {
  if (API_BASE_URL && transactionId) {
    try {
      const res = await fetch(apiUrl(`/payment/receipt/${encodeURIComponent(transactionId)}`), {
        cache: "no-store",
      });
      if (res.ok) {
        return (await res.json()) as SuccessfulPaymentPageData;
      }
    } catch {
      // Backend offline, fallback to mock data
    }
  }

  return { ...initialSuccessfulPaymentPageData };
}
