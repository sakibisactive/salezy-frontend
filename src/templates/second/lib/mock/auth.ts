import type { AuthUser, SignInFormData, SignUpFormData } from "@/templates/second/types/auth";

/**
 * Mock account directory.
 *
 * Exists so sign-in actually validates credentials while there is no backend —
 * previously any non-empty password was accepted, which hid every bug in the
 * flow. Replaced wholesale by `POST /auth/login` once the backend is live.
 */
export interface MockAccount extends AuthUser {
  password: string;
}

export const MOCK_ACCOUNTS: MockAccount[] = [
  {
    id: "user-aisha-rahman",
    fullName: "Aisha Rahman",
    email: "aisha.rahman@example.com",
    mobile: "+1 (555) 234-5678",
    avatarInitials: "AR",
    password: "password123",
  },
  {
    id: "user-marcus-webb",
    fullName: "Marcus Webb",
    email: "marcus.webb@example.com",
    mobile: "+1 (555) 771-0042",
    avatarInitials: "MW",
    password: "password123",
  },
  {
    id: "user-priya-nair",
    fullName: "Priya Nair",
    email: "priya.nair@example.com",
    mobile: "+44 20 7946 0812",
    avatarInitials: "PN",
    password: "password123",
  },
];

/** The account a simulated Google sign-in resolves to. */
export const demoAuthUser: AuthUser = {
  id: MOCK_ACCOUNTS[0].id,
  fullName: MOCK_ACCOUNTS[0].fullName,
  email: MOCK_ACCOUNTS[0].email,
  mobile: MOCK_ACCOUNTS[0].mobile,
  avatarInitials: MOCK_ACCOUNTS[0].avatarInitials,
};

export function findMockAccount(email: string): MockAccount | undefined {
  const needle = email.trim().toLowerCase();
  return MOCK_ACCOUNTS.find((account) => account.email.toLowerCase() === needle);
}

/** Strip the password before anything leaves this module. */
export function toAuthUser(account: MockAccount): AuthUser {
  const { password: _password, ...user } = account;
  void _password;
  return user;
}

export function initialsFor(fullName: string): string {
  return (
    fullName
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U"
  );
}

export const initialSignInData: SignInFormData = {
  email: "",
  password: "",
  rememberMe: true,
};

export const initialSignUpData: SignUpFormData = {
  fullName: "",
  email: "",
  mobile: "",
  password: "",
  confirmPassword: "",
  agreeToTerms: false,
};
