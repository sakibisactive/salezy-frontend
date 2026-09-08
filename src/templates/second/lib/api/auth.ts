import { apiClient } from "@/templates/second/lib/api/client";
import { demoAuthUser } from "@/templates/second/lib/mock/auth";
import type {
  AuthResponse,
  SignInFormData,
  SignUpFormData,
} from "@/templates/second/types/auth";

/**
 * Authenticates a user with email and password.
 */
export async function loginWithCredentials(
  data: SignInFormData
): Promise<AuthResponse> {
  const apiRes = await apiClient<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

  if (apiRes.error !== "MOCK_MODE_ACTIVE") {
    if (apiRes.ok && apiRes.data) {
      return apiRes.data;
    }
    return {
      success: false,
      message: apiRes.error || "Invalid email or password.",
    };
  }

  // Simulated latency for mock mode
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (data.email && data.password) {
    return {
      success: true,
      user: {
        ...demoAuthUser,
        email: data.email,
      },
      token: `mock-jwt-${Date.now()}`,
      message: "Successfully logged in!",
    };
  }

  return {
    success: false,
    message: "Invalid email or password.",
  };
}

/**
 * Handles Google OAuth simulation.
 */
export async function loginWithGoogle(): Promise<AuthResponse> {
  const apiRes = await apiClient<AuthResponse>("/auth/google", {
    method: "POST",
  });

  if (apiRes.error !== "MOCK_MODE_ACTIVE") {
    if (apiRes.ok && apiRes.data) {
      return apiRes.data;
    }
    return {
      success: false,
      message: apiRes.error || "Google authentication failed.",
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    success: true,
    user: demoAuthUser,
    token: `mock-google-jwt-${Date.now()}`,
    message: "Google login successful!",
  };
}

/**
 * Registers a new user account.
 */
export async function registerAccount(
  data: SignUpFormData
): Promise<AuthResponse> {
  const apiRes = await apiClient<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });

  if (apiRes.error !== "MOCK_MODE_ACTIVE") {
    if (apiRes.ok && apiRes.data) {
      return apiRes.data;
    }
    return {
      success: false,
      message: apiRes.error || "Account registration failed.",
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 600));

  const initials = data.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return {
    success: true,
    user: {
      id: `user-${Date.now()}`,
      fullName: data.fullName,
      email: data.email,
      mobile: data.mobile,
      avatarInitials: initials || "U",
    },
    token: `mock-jwt-${Date.now()}`,
    message: "Account created successfully!",
  };
}
