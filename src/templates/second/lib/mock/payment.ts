import { checkoutSteps } from "./cart";
import type {
  PaymentPageData,
  CreditCardFormData,
  PaymentOrderItem,
} from "@/templates/second/types/payment";

export const mockPaymentOrderItems: PaymentOrderItem[] = [
  {
    id: "item-1",
    name: "Apple iPhone 14 Pro Max 128Gb Deep Purple",
    price: 1399,
    image: "/second/images/payment/mini-iphone.png",
    quantity: 1,
  },
  {
    id: "item-2",
    name: "AirPods Max Silver",
    price: 549,
    image: "/second/images/payment/mini-airpods.png",
    quantity: 1,
  },
  {
    id: "item-3",
    name: "Apple Watch Series 9 GPS 41mm",
    price: 399,
    image: "/second/images/payment/mini-watch.png",
    quantity: 1,
  },
];

/** An empty card form. Never pre-fill real-looking card details for a shopper. */
export const defaultCreditCardData: CreditCardFormData = {
  cardholderName: "",
  cardNumber: "",
  expDate: "",
  cvv: "",
  sameAsBilling: true,
};

/** Test-card values for manual QA; wire to a button only in non-production builds. */
export const demoCreditCardData: CreditCardFormData = {
  cardholderName: "John Carter",
  cardNumber: "4242 4242 4242 4242",
  expDate: "02/30",
  cvv: "350",
  sameAsBilling: true,
};

export const initialPaymentPageData: PaymentPageData = {
  title: "Payment",
  subtitle: "Choose your payment method and complete your order securely.",
  steps: checkoutSteps.map((s) => ({
    ...s,
    status:
      s.id === "step-payment"
        ? "active"
        : "completed",
  })),
  fallbackAddress: "1131 Dusty Townline, Jacksonville, TX 40322",
  shipmentMethod: "Free",
  availableMethods: [
    { id: "credit_card", name: "Credit Card" },
    { id: "paypal", name: "PayPal" },
    { id: "paypal_credit", name: "PayPal Credit" },
  ],
  fallbackItems: mockPaymentOrderItems,
  fallbackBill: {
    subtotal: 519.52,
    discount: 111.87,
    shipmentCost: 22.5,
    grandTotal: 543.02,
  },
};
