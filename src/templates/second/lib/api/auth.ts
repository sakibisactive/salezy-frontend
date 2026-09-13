import { mutation } from "@/lib/api/resource";
import {
  demoAuthUser,
  findMockAccount,
  initialsFor,
  toAuthUser,
} from "@/templates/second/lib/mock/auth";
import type {
  AuthResponse,
  SignInFormData,
  SignUpFormData,
} from "@/templates/second/types/auth";

/**
 * Authentication.
 *
 * Each call posts to the backend when one is configured. Without a backend the
 * mock branch validates against the local account directory, so the sign-in
 * flow behaves like the real thing — wrong passwords are rejected, and the
 * session that comes back identifies the account that actually signed in.
 */

function mockToken(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function loginWithCredentials(data: SignInFormData): Promise<AuthResponse> {
  const res = await mutation<AuthResponse, SignInFormData>("/auth/login", data, {
    simulate: () => {
      const account = findMockAccount(data.email);
      if (!account || account.password !== data.password) {
        return { success: false, message: "Invalid email or password." };
      }
      return {
        success: true,
        user: toAuthUser(account),
        token: mockToken("mock-jwt"),
        message: "Successfully logged in.",
      };
    },
  });

  return res.data ?? { success: false, message: res.message ?? "Unable to sign in." };
}

/**
 * Google sign-in.
 *
 * Posts to `/auth/google`, which a real deployment backs with an OAuth
 * provider. With no backend configured this resolves to the demo account —
 * it cannot perform a genuine Google handshake from the browser alone.
 */
export async function loginWithGoogle(): Promise<AuthResponse> {
  const res = await mutation<AuthResponse>("/auth/google", undefined, {
    simulate: {
      success: true,
      user: demoAuthUser,
      token: mockToken("mock-google-jwt"),
      message: "Signed in with Google.",
    },
  });

  return res.data ?? { success: false, message: res.message ?? "Google sign-in failed." };
}

export async function registerAccount(data: SignUpFormData): Promise<AuthResponse> {
  const res = await mutation<AuthResponse, SignUpFormData>("/auth/register", data, {
    simulate: () => {
      if (findMockAccount(data.email)) {
        return { success: false, message: "An account with that email already exists." };
      }
      return {
        success: true,
        user: {
          id: `user-${Date.now().toString(36)}`,
          fullName: data.fullName,
          email: data.email,
          mobile: data.mobile,
          avatarInitials: initialsFor(data.fullName),
        },
        token: mockToken("mock-jwt"),
        message: "Account created successfully.",
      };
    },
  });

  return res.data ?? { success: false, message: res.message ?? "Unable to create account." };
}

/** Starts a password reset. Simulated while running on mock data. */
export async function requestPasswordReset(
  email: string
): Promise<{ success: boolean; message?: string }> {
  const res = await mutation<{ message?: string }, { email: string }>(
    "/auth/forgot-password",
    { email },
    {
      simulate: {
        message: `If an account exists for ${email}, reset instructions are on their way.`,
      },
    }
  );
  return { success: res.success, message: res.data?.message ?? res.message };
}
