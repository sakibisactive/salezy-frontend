import { resource } from "@/lib/api/resource";
import { initialSuccessfulPaymentPageData } from "@/templates/second/lib/mock/payment-result";
import type { SuccessfulPaymentPageData } from "@/templates/second/types/payment-result";

export async function getSuccessfulPaymentData(
  transactionId?: string
): Promise<SuccessfulPaymentPageData> {
  const path = transactionId
    ? `/payment/receipt/${encodeURIComponent(transactionId)}`
    : "/payment/receipt/latest";

  return resource<SuccessfulPaymentPageData>(path, initialSuccessfulPaymentPageData, {
    cache: "no-store",
    next: undefined,
  });
}
