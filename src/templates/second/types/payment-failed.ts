export interface PaymentFailedData {
  title: string;
  subtitle?: string;
  message: string;
  errorCode?: string;
  retryHref: string;
  homeHref?: string;
}
