"use client";

import { useState } from "react";
import type { UserProfile, GenderOption } from "@/templates/second/types/account";

interface PersonalDetailsFormProps {
  initialProfile: UserProfile;
  onSave?: (updatedProfile: UserProfile) => Promise<void> | void;
}

export default function PersonalDetailsForm({
  initialProfile,
  onSave,
}: PersonalDetailsFormProps) {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const genderOptions: GenderOption[] = [
    "Female",
    "Male",
    "Other",
    "Prefer not to say",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!profile.fullName.trim()) {
      setErrorMessage("Full name is required.");
      return;
    }
    if (!profile.email.trim() || !profile.email.includes("@")) {
      setErrorMessage("A valid email address is required.");
      return;
    }

    setIsSaving(true);
    try {
      if (onSave) {
        await onSave(profile);
      }
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch {
      setErrorMessage("Failed to update profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col gap-6">
        <div className="border-b border-border/40 pb-4">
          <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
            Personal details
          </h3>
          <p className="text-xs sm:text-sm text-muted mt-1">
            Manage your personal profile information and contact details.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-3 rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-sm font-semibold text-emerald-800 animate-fade-in">
            <svg
              className="h-5 w-5 text-emerald-600 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>Your personal details have been updated successfully!</span>
          </div>
        )}

        {errorMessage && (
          <div className="flex items-center gap-3 rounded-lg bg-red-50 border border-red-200 p-4 text-sm font-semibold text-red-700 animate-fade-in">
            <svg
              className="h-5 w-5 text-red-600 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Full Name */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="fullName"
                className="text-sm font-bold text-ink"
              >
                Full Name <span className="text-danger">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                value={profile.fullName}
                onChange={(e) =>
                  setProfile({ ...profile, fullName: e.target.value })
                }
                placeholder="Enter your full name"
                required
                className="w-full rounded-lg border border-border/70 bg-surface-alt/50 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand focus:bg-surface"
              />
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-sm font-bold text-ink"
              >
                Email Address <span className="text-danger">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile({ ...profile, email: e.target.value })
                }
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-border/70 bg-surface-alt/50 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand focus:bg-surface"
              />
            </div>

            {/* Mobile Number */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="mobile"
                className="text-sm font-bold text-ink"
              >
                Mobile Number
              </label>
              <input
                id="mobile"
                type="tel"
                value={profile.mobile}
                onChange={(e) =>
                  setProfile({ ...profile, mobile: e.target.value })
                }
                placeholder="+1 (555) 000-0000"
                className="w-full rounded-lg border border-border/70 bg-surface-alt/50 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand focus:bg-surface"
              />
            </div>

            {/* Date of Birth */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="dateOfBirth"
                className="text-sm font-bold text-ink"
              >
                Date of Birth
              </label>
              <input
                id="dateOfBirth"
                type="date"
                value={profile.dateOfBirth}
                onChange={(e) =>
                  setProfile({ ...profile, dateOfBirth: e.target.value })
                }
                className="w-full rounded-lg border border-border/70 bg-surface-alt/50 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand focus:bg-surface"
              />
            </div>
          </div>

          {/* Gender Selector Chips */}
          <div className="flex flex-col gap-2.5 pt-2">
            <label className="text-sm font-bold text-ink">Gender</label>
            <div className="flex flex-wrap gap-2.5">
              {genderOptions.map((option) => {
                const isSelected = profile.gender === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setProfile({ ...profile, gender: option })}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-brand text-white shadow-xs font-semibold"
                        : "bg-surface-alt text-ink hover:bg-border/30"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-border/40 flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-brand hover:bg-brand-strong text-white font-semibold text-sm sm:text-base shadow-sm transition-all duration-200 disabled:opacity-50 cursor-pointer"
            >
              {isSaving ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save Changes</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
