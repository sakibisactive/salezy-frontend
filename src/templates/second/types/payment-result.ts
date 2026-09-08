export interface SuccessfulPaymentData {
  paymentType: string;
  phoneNumber: string;
  email: string;
  transactionId: string;
  amountPaid: number;
  status: "success";
  timestamp?: string;
  orderId?: string;
}

export interface SuccessfulPaymentPageData {
  title: string;
  subtitle?: string;
  receipt: SuccessfulPaymentData;
}
