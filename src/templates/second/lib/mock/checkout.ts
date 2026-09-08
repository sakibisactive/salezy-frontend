import { checkoutSteps } from "./cart";
import type {
  CheckoutAddressFormData,
  DistrictOption,
  CheckoutPageData,
} from "@/templates/second/types/checkout";

export const mockDistricts: DistrictOption[] = [
  { id: "dhaka-city", name: "Dhaka - City", thanas: ["Dhanmondi", "Gulshan", "Banani", "Uttara", "Mirpur", "Mohammadpur", "Badda", "Tejgaon"] },
  { id: "chattogram", name: "Chattogram", thanas: ["Pahartali", "Kotwali", "Panchlaish", "Bakolia", "Halishahar"] },
  { id: "sylhet", name: "Sylhet", thanas: ["Sylhet Sadar", "Beanibazar", "Golapganj", "Zakiganj"] },
  { id: "rajshahi", name: "Rajshahi", thanas: ["Boalia", "Rajpara", "Motihar", "Shah Mokhdum"] },
  { id: "khulna", name: "Khulna", thanas: ["Khulna Sadar", "Sonadanga", "Daulatpur", "Khalishpur"] },
  { id: "barishal", name: "Barishal", thanas: ["Barishal Sadar", "Bakerganj", "Babuganj", "Gournadi"] },
  { id: "rangpur", name: "Rangpur", thanas: ["Rangpur Sadar", "Pirganj", "Badarganj", "Mithapukur"] },
  { id: "mymensingh", name: "Mymensingh", thanas: ["Mymensingh Sadar", "Muktagachha", "Trishal", "Bhaluka"] },
  { id: "gazipur", name: "Gazipur", thanas: ["Gazipur Sadar", "Kaliakair", "Kapasia", "Sreepur", "Tongi"] },
  { id: "narayanganj", name: "Narayanganj", thanas: ["Narayanganj Sadar", "Bandar", "Rupganj", "Sonargaon"] },
  { id: "cumilla", name: "Cumilla", thanas: ["Cumilla Adarsha Sadar", "Laksam", "Debidwar", "Daudkandi"] },
];

export const defaultCheckoutFormData: CheckoutAddressFormData = {
  firstName: "",
  lastName: "",
  address: "",
  upazilaThana: "",
  district: "Dhaka - City",
  mobile: "",
  email: "",
  comment: "",
};

export const initialCheckoutPageData: CheckoutPageData = {
  title: "Checkout",
  subtitle: "Enter your shipping details to proceed to payment",
  steps: checkoutSteps.map((s) => ({
    ...s,
    status:
      s.id === "step-cart"
        ? "completed"
        : s.id === "step-checkout"
        ? "active"
        : "upcoming",
  })),
  districts: mockDistricts,
  defaultFormData: defaultCheckoutFormData,
  fallbackBill: {
    subtotal: 519.52,
    discount: 111.87,
    shipmentCost: 22.5,
    grandTotal: 543.02,
  },
};
