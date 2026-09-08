import type { AuthUser, SignInFormData, SignUpFormData } from "@/templates/second/types/auth";

export const demoAuthUser: AuthUser = {
  id: "user-aisha-rahman",
  fullName: "Aisha Rahman",
  email: "aisha.rahman@example.com",
  mobile: "+1 (555) 234-5678",
  avatarInitials: "AR",
};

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
