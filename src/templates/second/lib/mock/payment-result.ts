import type {
  SuccessfulPaymentData,
  SuccessfulPaymentPageData,
} from "@/templates/second/types/payment-result";

export const mockSuccessfulPaymentData: SuccessfulPaymentData = {
  paymentType: "Net Banking",
  phoneNumber: "+12345678910",
  email: "JimmySmith1996@gmail.com",
  transactionId: "2345678910",
  amountPaid: 543.02,
  status: "success",
  timestamp: new Date().toISOString(),
  orderId: "SLZ-894102",
};

export const initialSuccessfulPaymentPageData: SuccessfulPaymentPageData = {
  title: "Successful Payment",
  subtitle: "Your payment has been successfully processed and your order is confirmed.",
  receipt: mockSuccessfulPaymentData,
};
