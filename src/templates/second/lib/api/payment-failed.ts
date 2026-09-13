import { resource } from "@/lib/api/resource";
import { mockPaymentFailedData } from "@/templates/second/lib/mock/payment-failed";
import type { PaymentFailedData } from "@/templates/second/types/payment-failed";

export async function getPaymentFailedData(errorCode?: string): Promise<PaymentFailedData> {
  const path = errorCode
    ? `/payment/error/${encodeURIComponent(errorCode)}`
    : "/payment/error/latest";

  return resource<PaymentFailedData>(path, mockPaymentFailedData, {
    cache: "no-store",
    next: undefined,
  });
}
