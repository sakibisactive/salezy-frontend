"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/templates/second/components/layout/Header/Logo";
import { useAuthStore } from "@/templates/second/store/useAuthStore";
import { routes } from "@/config/routes";
import type { SignUpFormData } from "@/templates/second/types/auth";

interface SignUpFormProps {
  redirectPath?: string;
}

export default function SignUpForm({ redirectPath = routes.account }: SignUpFormProps) {
  const signUp = useAuthStore((state) => state.signUp);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const router = useRouter();
  const [formData, setFormData] = useState<SignUpFormData>({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!formData.fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!formData.mobile.trim()) {
      setErrorMessage("Please enter your mobile phone number.");
      return;
    }
    if (formData.password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }
    if (!formData.agreeToTerms) {
      setErrorMessage("You must agree to the Terms of Service & Privacy Policy.");
      return;
    }

    setIsLoading(true);
    try {
      const ok = await signUp(formData);
      if (ok) {
        setSuccessMessage("Account created successfully! Redirecting to your account...");
        router.push(redirectPath);
      } else {
        setErrorMessage(
          useAuthStore.getState().error || "Failed to create account. Please try again."
        );
      }
    } catch {
      setErrorMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setErrorMessage("");
    setIsGoogleLoading(true);
    try {
      const ok = await signInWithGoogle();
      if (ok) {
        setSuccessMessage("Google signup successful! Redirecting...");
        router.push(redirectPath);
      } else {
        setErrorMessage(useAuthStore.getState().error || "Failed to sign up with Google.");
      }
    } catch {
      setErrorMessage("Failed to sign up with Google.");
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[560px] rounded-2xl border border-border/70 bg-surface p-7 sm:p-10 md:p-12 shadow-xs">
      <div className="flex flex-col gap-6">
        {/* Top Logo */}
        <div className="flex justify-center">
          <Logo />
        </div>

        {/* Heading & Subtitle */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Create Your Account
          </h1>
          <p className="text-sm text-muted">
            Join Salezy and start shopping
          </p>
        </div>

        {/* Feedback Alerts */}
        {successMessage && (
          <div className="flex items-center gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 p-3.5 text-sm font-semibold text-emerald-800 animate-fade-in">
            <svg className="h-5 w-5 text-emerald-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="flex items-center gap-2.5 rounded-lg bg-red-50 border border-red-200 p-3.5 text-sm font-semibold text-red-700 animate-fade-in">
            <svg className="h-5 w-5 text-red-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Social Auth: Google */}
        <button
          type="button"
          onClick={handleGoogleSignup}
          disabled={isGoogleLoading || isLoading}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-border/80 bg-surface px-4 py-3 text-sm font-bold text-ink hover:bg-surface-alt transition-all duration-200 disabled:opacity-60 cursor-pointer shadow-2xs"
        >
          {isGoogleLoading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          )}
          <span>Log in with Google</span>
        </button>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="w-full border-t border-border/60" />
          <span className="absolute bg-surface px-4 text-xs font-semibold text-muted uppercase tracking-wider">
            OR
          </span>
        </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-name" className="text-sm font-bold text-ink">
              Full Name <span className="text-danger">*</span>
            </label>
            <input
              id="signup-name"
              type="text"
              required
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              placeholder="Your full name"
              className="w-full rounded-lg border border-border/80 bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-email" className="text-sm font-bold text-ink">
              Email <span className="text-danger">*</span>
            </label>
            <input
              id="signup-email"
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Enter your email"
              className="w-full rounded-lg border border-border/80 bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
          </div>

          {/* Mobile Number */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-mobile" className="text-sm font-bold text-ink">
              Mobile Number <span className="text-danger">*</span>
            </label>
            <input
              id="signup-mobile"
              type="tel"
              required
              value={formData.mobile}
              onChange={(e) =>
                setFormData({ ...formData, mobile: e.target.value })
              }
              placeholder="Enter your number"
              className="w-full rounded-lg border border-border/80 bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-password" className="text-sm font-bold text-ink">
              Password <span className="text-danger">*</span>
            </label>
            <div className="relative flex items-center">
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="At least 8 characters"
                className="w-full rounded-lg border border-border/80 bg-surface px-4 py-3 pr-11 text-sm text-ink outline-none transition-colors focus:border-brand"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 p-1 text-muted hover:text-ink transition-colors cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-confirm-password" className="text-sm font-bold text-ink">
              Confirm Password <span className="text-danger">*</span>
            </label>
            <div className="relative flex items-center">
              <input
                id="signup-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                required
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                placeholder="Re-enter your password"
                className="w-full rounded-lg border border-border/80 bg-surface px-4 py-3 pr-11 text-sm text-ink outline-none transition-colors focus:border-brand"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 p-1 text-muted hover:text-ink transition-colors cursor-pointer"
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Terms Agreement Checkbox */}
          <div className="flex items-start gap-2.5 pt-1">
            <input
              id="agree-terms"
              type="checkbox"
              required
              checked={formData.agreeToTerms}
              onChange={(e) =>
                setFormData({ ...formData, agreeToTerms: e.target.checked })
              }
              className="mt-1 h-4 w-4 rounded border-border text-brand focus:ring-brand accent-brand cursor-pointer shrink-0"
            />
            <label htmlFor="agree-terms" className="text-xs sm:text-sm text-body leading-relaxed cursor-pointer select-none">
              I agree to the{" "}
              <Link href="/terms" className="font-semibold text-brand hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="font-semibold text-brand hover:underline">
                Privacy Policy
              </Link>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || isGoogleLoading}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-3.5 text-base font-bold text-white shadow-sm transition-all duration-200 hover:bg-brand-strong active:scale-98 disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <>
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Creating Account...</span>
              </>
            ) : (
              <span>Create Account</span>
            )}
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center pt-2 border-t border-border/40 text-sm text-muted">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-bold text-brand hover:underline transition-colors ml-1"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
