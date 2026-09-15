import { create } from "zustand";
import type {
  CheckoutAddressFormData,
  CheckoutFormErrors,
} from "@/templates/second/types/checkout";
import type { UserAddress } from "@/templates/second/types/account";

export type { CheckoutAddressFormData, CheckoutFormErrors };

const emptyCheckoutForm: CheckoutAddressFormData = {
  firstName: "",
  lastName: "",
  address: "",
  upazilaThana: "",
  district: "",
  mobile: "",
  email: "",
  comment: "",
};

interface CheckoutStoreState {
  formData: CheckoutAddressFormData;
  errors: CheckoutFormErrors;
  isSubmitted: boolean;

  setField: (field: keyof CheckoutAddressFormData, value: string) => void;
  setFormData: (data: Partial<CheckoutAddressFormData>) => void;
  prefillFromAddress: (address: UserAddress, email?: string) => void;
  validate: () => boolean;
  clearErrors: () => void;
  reset: () => void;
}

export const useCheckoutStore = create<CheckoutStoreState>((set, get) => ({
  formData: emptyCheckoutForm,
  errors: {},
  isSubmitted: false,

  setField: (field, value) =>
    set((state) => ({
      formData: { ...state.formData, [field]: value },
      errors: { ...state.errors, [field]: undefined },
    })),

  setFormData: (data) =>
    set((state) => ({
      formData: { ...state.formData, ...data },
    })),

  prefillFromAddress: (address, email = "") => {
    const names = (address.recipientName || "").trim().split(" ");
    const firstName = names[0] || "";
    const lastName = names.slice(1).join(" ") || "";
    set((state) => ({
      formData: {
        ...state.formData,
        firstName: firstName || state.formData.firstName,
        lastName: lastName || state.formData.lastName,
        address: address.streetAddress || state.formData.address,
        upazilaThana: address.city || state.formData.upazilaThana,
        district: address.state || state.formData.district,
        mobile: address.phone || state.formData.mobile,
        email: email || state.formData.email,
      },
    }));
  },

  clearErrors: () => set({ errors: {} }),

  validate: () => {
    const { formData } = get();
    const newErrors: CheckoutFormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }
    if (!formData.upazilaThana.trim()) {
      newErrors.upazilaThana = "Upazila/Thana is required";
    }
    if (!formData.district.trim()) {
      newErrors.district = "District is required";
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[0-9+-\s()]{7,18}$/.test(formData.mobile.trim())) {
      newErrors.mobile = "Please enter a valid mobile number";
    }

    if (formData.email && formData.email.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        newErrors.email = "Please enter a valid email address";
      }
    }

    const isValid = Object.keys(newErrors).length === 0;
    set({ errors: newErrors, isSubmitted: true });
    return isValid;
  },

  reset: () =>
    set({
      formData: emptyCheckoutForm,
      errors: {},
      isSubmitted: false,
    }),
}));
