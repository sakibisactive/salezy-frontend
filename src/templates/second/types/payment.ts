import type { CheckoutStep } from "./cart";
import type { CheckoutBillBreakdown } from "./checkout";

export type PaymentMethodType = "credit_card" | "paypal" | "paypal_credit";

export interface CreditCardFormData {
  cardholderName: string;
  cardNumber: string;
  expDate: string;
  cvv: string;
  sameAsBilling: boolean;
}

export interface CreditCardFormErrors {
  cardholderName?: string;
  cardNumber?: string;
  expDate?: string;
  cvv?: string;
}

export interface PaymentOrderItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity?: number;
}

export interface PaymentPageData {
  title: string;
  subtitle?: string;
  steps: CheckoutStep[];
  fallbackAddress: string;
  shipmentMethod: string;
  availableMethods: Array<{ id: PaymentMethodType; name: string }>;
  fallbackItems: PaymentOrderItem[];
  fallbackBill: CheckoutBillBreakdown;
}

export interface PaymentTransactionResult {
  success: boolean;
  transactionId?: string;
  orderId?: string;
  message?: string;
  amountPaid?: number;
}
