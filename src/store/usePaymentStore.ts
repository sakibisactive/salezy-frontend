import { create } from "zustand";
import type {
  PaymentMethodType,
  CreditCardFormData,
  CreditCardFormErrors,
  PaymentTransactionResult,
} from "@/templates/second/types/payment";
import { processPaymentTransaction } from "@/templates/second/lib/api/payment";
import { useToastStore } from "./useToastStore";

export type {
  PaymentMethodType,
  CreditCardFormData,
  CreditCardFormErrors,
  PaymentTransactionResult,
};

const emptyCardForm: CreditCardFormData = {
  cardholderName: "",
  cardNumber: "",
  expDate: "",
  cvv: "",
  sameAsBilling: true,
};

interface PaymentStoreState {
  selectedMethod: PaymentMethodType;
  cardData: CreditCardFormData;
  errors: CreditCardFormErrors;
  isProcessing: boolean;
  isSuccess: boolean;
  orderResult: PaymentTransactionResult | null;

  setMethod: (method: PaymentMethodType) => void;
  setCardField: (field: keyof CreditCardFormData, value: string | boolean) => void;
  validateCard: () => boolean;
  clearErrors: () => void;
  processPayment: (orderId?: string, amount?: number) => Promise<boolean>;
  reset: () => void;
}

export const usePaymentStore = create<PaymentStoreState>((set, get) => ({
  selectedMethod: "credit_card",
  cardData: emptyCardForm,
  errors: {},
  isProcessing: false,
  isSuccess: false,
  orderResult: null,

  setMethod: (method) => set({ selectedMethod: method }),

  setCardField: (field, value) =>
    set((state) => ({
      cardData: { ...state.cardData, [field]: value },
      errors: { ...state.errors, [field]: undefined },
    })),

  clearErrors: () => set({ errors: {} }),

  validateCard: () => {
    const { selectedMethod, cardData } = get();
    if (selectedMethod !== "credit_card") {
      set({ errors: {} });
      return true;
    }

    const newErrors: CreditCardFormErrors = {};

    if (!cardData.cardholderName.trim()) {
      newErrors.cardholderName = "Cardholder name is required";
    }

    const cleanNumber = cardData.cardNumber.replace(/\s+/g, "");
    if (!cleanNumber) {
      newErrors.cardNumber = "Card number is required";
    } else if (!/^\d{13,19}$/.test(cleanNumber)) {
      newErrors.cardNumber = "Please enter a valid card number (13-19 digits)";
    }

    if (!cardData.expDate.trim()) {
      newErrors.expDate = "Expiration date is required";
    } else if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(cardData.expDate.trim())) {
      newErrors.expDate = "Format: MM/YY";
    }

    if (!cardData.cvv.trim()) {
      newErrors.cvv = "CVV is required";
    } else if (!/^\d{3,4}$/.test(cardData.cvv.trim())) {
      newErrors.cvv = "3 or 4 digits";
    }

    const isValid = Object.keys(newErrors).length === 0;
    set({ errors: newErrors });
    return isValid;
  },

  processPayment: async (orderId = "SLZ-ORDER", amount?: number) => {
    const { validateCard, selectedMethod, cardData } = get();

    if (!validateCard()) {
      useToastStore.getState().error("Please fill in the required payment fields correctly.");
      return false;
    }

    set({ isProcessing: true });
    try {
      const result = await processPaymentTransaction(orderId, selectedMethod, cardData);
      set({
        isProcessing: false,
        isSuccess: result.success,
        orderResult: { ...result, amountPaid: amount },
      });
      if (result.success) {
        useToastStore.getState().success("Payment processed successfully!");
      } else {
        useToastStore.getState().error(result.message || "Payment declined. Please try again.");
      }
      return result.success;
    } catch {
      set({
        isProcessing: false,
        isSuccess: false,
        orderResult: {
          success: false,
          message: "Payment failed. Please try again.",
          amountPaid: amount,
        },
      });
      useToastStore.getState().error("Payment gateway error. Please try again.");
      return false;
    }
  },

  reset: () =>
    set({
      selectedMethod: "credit_card",
      cardData: emptyCardForm,
      errors: {},
      isProcessing: false,
      isSuccess: false,
      orderResult: null,
    }),
}));
