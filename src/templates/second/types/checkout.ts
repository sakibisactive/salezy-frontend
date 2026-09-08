import type { CheckoutStep } from "./cart";

export interface CheckoutAddressFormData {
  firstName: string;
  lastName: string;
  address: string;
  upazilaThana: string;
  district: string;
  mobile: string;
  email?: string;
  comment?: string;
}

export interface CheckoutFormErrors {
  firstName?: string;
  lastName?: string;
  address?: string;
  upazilaThana?: string;
  district?: string;
  mobile?: string;
  email?: string;
}

export interface DistrictOption {
  id: string;
  name: string;
  thanas?: string[];
}

export interface CheckoutBillBreakdown {
  subtotal: number;
  discount: number;
  shipmentCost: number;
  grandTotal: number;
}

export interface CheckoutPageData {
  title: string;
  subtitle?: string;
  steps: CheckoutStep[];
  districts: DistrictOption[];
  defaultFormData: Partial<CheckoutAddressFormData>;
  fallbackBill: CheckoutBillBreakdown;
}
