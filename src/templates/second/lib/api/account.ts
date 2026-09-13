import { apiClient, apiUrl, API_BASE_URL } from "@/templates/second/lib/api/client";
import { mockAccountData } from "@/templates/second/lib/mock/account";
import type {
  AccountPageData,
  UserProfile,
  UserOrder,
  UserAddress,
} from "@/templates/second/types/account";

/**
 * Fetches the current user's complete account dashboard data.
 */
export async function getAccountPageData(): Promise<AccountPageData> {
  const res = await apiClient<AccountPageData>("/account/me", {
    next: { revalidate: 0 },
  });

  if (res.ok && res.data) {
    return res.data;
  }

  return { ...mockAccountData };
}

/**
 * Updates the user's profile details.
 */
export async function updateUserProfile(
  updatedProfile: Partial<UserProfile>
): Promise<{ success: boolean; profile: UserProfile; message?: string }> {
  const apiRes = await apiClient<UserProfile>("/account/profile", {
    method: "PUT",
    body: JSON.stringify(updatedProfile),
  });

  if (apiRes.error !== "MOCK_MODE_ACTIVE") {
    if (apiRes.ok && apiRes.data) {
      return { success: true, profile: apiRes.data };
    }
    return {
      success: false,
      profile: { ...mockAccountData.profile, ...updatedProfile },
      message: apiRes.error || "Failed to update profile",
    };
  }

  return {
    success: true,
    profile: {
      ...mockAccountData.profile,
      ...updatedProfile,
    },
  };
}

/**
 * Adds or updates a saved user address.
 */
export async function saveUserAddress(
  address: Partial<UserAddress>
): Promise<{ success: boolean; address: UserAddress; message?: string }> {
  const apiRes = await apiClient<UserAddress>("/account/addresses", {
    method: "POST",
    body: JSON.stringify(address),
  });

  if (apiRes.error !== "MOCK_MODE_ACTIVE") {
    if (apiRes.ok && apiRes.data) {
      return { success: true, address: apiRes.data };
    }
    const fallbackAddr: UserAddress = {
      id: address.id || `addr-${Date.now()}`,
      type: address.type || "Home",
      recipientName: address.recipientName || "Default",
      phone: address.phone || "",
      streetAddress: address.streetAddress || "",
      city: address.city || "",
      state: address.state || "",
      zipCode: address.zipCode || "",
      country: address.country || "",
      isDefaultShipping: Boolean(address.isDefaultShipping),
      isDefaultBilling: Boolean(address.isDefaultBilling),
    };

    return {
      success: false,
      address: fallbackAddr,
      message: apiRes.error || "Failed to save address",
    };
  }

  const fallbackAddr: UserAddress = {
    id: address.id || `addr-${Date.now()}`,
    type: address.type || "Home",
    recipientName: address.recipientName || "Default",
    phone: address.phone || "",
    streetAddress: address.streetAddress || "",
    city: address.city || "",
    state: address.state || "",
    zipCode: address.zipCode || "",
    country: address.country || "",
    isDefaultShipping: Boolean(address.isDefaultShipping),
    isDefaultBilling: Boolean(address.isDefaultBilling),
  };

  return {
    success: true,
    address: fallbackAddr,
  };
}

/**
 * Cancels an active order.
 */
export async function cancelOrder(
  orderId: string
): Promise<{ success: boolean; message?: string }> {
  const apiRes = await apiClient<{ success: boolean; message?: string }>(`/account/orders/${orderId}/cancel`, {
    method: "POST",
  });

  if (apiRes.error !== "MOCK_MODE_ACTIVE") {
    if (apiRes.ok && apiRes.data) {
      return apiRes.data;
    }
    return {
      success: false,
      message: apiRes.error || "Failed to cancel order",
    };
  }

  return {
    success: true,
    message: "Order has been cancelled successfully.",
  };
}

/**
 * Fetches the user's full order history.
 */
export async function getUserOrders(): Promise<UserOrder[]> {
  const res = await apiClient<UserOrder[]>("/account/orders", {
    next: { revalidate: 0 },
  });

  if (res.ok && res.data) {
    return res.data;
  }

  return [...mockAccountData.orders];
}

/**
 * Fetches the user's saved addresses.
 */
export async function getUserAddresses(): Promise<UserAddress[]> {
  const res = await apiClient<UserAddress[]>("/account/addresses", {
    next: { revalidate: 0 },
  });

  if (res.ok && res.data) {
    return res.data;
  }

  return [...mockAccountData.addresses];
}

/**
 * Uploads a new profile photo.
 *
 * Posts multipart to the backend when one is configured; otherwise returns a
 * local object URL so the new photo is visible immediately in mock mode.
 */
export async function updateUserAvatar(
  file: File
): Promise<{ success: boolean; avatarUrl?: string; message?: string }> {
  if (!API_BASE_URL) {
    return { success: true, avatarUrl: URL.createObjectURL(file) };
  }

  const body = new FormData();
  body.append("avatar", file);

  try {
    const res = await fetch(apiUrl("/account/avatar"), { method: "POST", body });
    if (!res.ok) {
      return { success: false, message: `Upload failed with status ${res.status}` };
    }
    const payload = (await res.json()) as { avatarUrl?: string; data?: { avatarUrl?: string } };
    return { success: true, avatarUrl: payload.avatarUrl ?? payload.data?.avatarUrl };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Upload failed",
    };
  }
}
