import { apiClient } from "@/templates/second/lib/api/client";
import { initialCheckoutPageData, mockDistricts } from "@/templates/second/lib/mock/checkout";
import type {
  CheckoutPageData,
  DistrictOption,
  CheckoutAddressFormData,
} from "@/templates/second/types/checkout";

/**
 * Fetches checkout page metadata, steps configuration, and defaults.
 * Attempts real backend fetch if NEXT_PUBLIC_API_BASE_URL is active,
 * otherwise falls back seamlessly to mock schema.
 */
export async function getCheckoutPageData(): Promise<CheckoutPageData> {
  const res = await apiClient<CheckoutPageData>("/checkout/config", {
    next: { revalidate: 60 },
  });

  if (res.ok && res.data) {
    return res.data;
  }

  return { ...initialCheckoutPageData };
}

/**
 * Fetches dynamic district / administrative division list.
 */
export async function getDistricts(): Promise<DistrictOption[]> {
  const res = await apiClient<DistrictOption[]>("/locations/districts", {
    next: { revalidate: 3600 },
  });

  if (res.ok && res.data) {
    return res.data;
  }

  return [...mockDistricts];
}

/**
 * Fetches thanas/upazilas for a selected district.
 */
export async function getUpazilasByDistrict(districtName: string): Promise<string[]> {
  const res = await apiClient<string[]>(`/locations/upazilas?district=${encodeURIComponent(districtName)}`, {
    next: { revalidate: 3600 },
  });

  if (res.ok && res.data) {
    // Accept either a bare array or an `{ upazilas: [...] }` envelope.
    if (Array.isArray(res.data)) return res.data;
    const envelope = res.data as { upazilas?: string[] } | null;
    return envelope?.upazilas ?? [];
  }

  const found = mockDistricts.find(
    (d) => d.name.toLowerCase() === districtName.toLowerCase() || d.id === districtName
  );
  return found?.thanas || [];
}

/**
 * Calculates dynamic shipment cost based on destination district.
 */
export async function calculateShippingFee(
  districtName: string
): Promise<{ shippingFee: number; estimatedDays: string }> {
  const res = await apiClient<{ shippingFee: number; estimatedDays: string }>(
    `/shipping/calculate?district=${encodeURIComponent(districtName)}`,
    {
      cache: "no-store",
    }
  );

  if (res.ok && res.data) {
    return res.data;
  }

  // Inside Dhaka is $22.50 / 1-2 days; Outside Dhaka is $29.00 / 2-4 days
  const isInsideDhaka = districtName.toLowerCase().includes("dhaka");
  return {
    shippingFee: isInsideDhaka ? 22.5 : 29.0,
    estimatedDays: isInsideDhaka ? "1-2 days" : "2-4 days",
  };
}

/**
 * Submits shipping and customer contact details to backend order service.
 */
export async function submitCheckoutAddress(
  formData: CheckoutAddressFormData
): Promise<{ success: boolean; orderId?: string; checkoutToken?: string; message?: string }> {
  const apiRes = await apiClient<{ success: boolean; orderId?: string; checkoutToken?: string; message?: string }>(
    "/checkout/address",
    {
      method: "POST",
      body: JSON.stringify(formData),
    }
  );

  if (apiRes.error !== "MOCK_MODE_ACTIVE") {
    if (apiRes.ok && apiRes.data) {
      return apiRes.data;
    }
    return {
      success: false,
      message: apiRes.error || "Unable to save shipping address.",
    };
  }

  // Local success simulation
  return {
    success: true,
    orderId: `SLZ-${Date.now().toString().slice(-6)}`,
    checkoutToken: `tok_${Math.random().toString(36).substring(2, 12)}`,
    message: "Shipping address saved successfully",
  };
}
