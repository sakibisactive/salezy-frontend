"use client";

import { useState } from "react";

export default function AccountSecurityTab() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!currentPassword) {
      setErrorMsg("Please enter your current password.");
      return;
    }
    if (newPassword.length < 8) {
      setErrorMsg("New password must be at least 8 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg("New passwords do not match.");
      return;
    }

    setSuccessMsg("Your password has been changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  return (
    <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-xs flex flex-col gap-6">
      <div className="border-b border-border/40 pb-4">
        <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
          Security & Password
        </h3>
        <p className="text-xs sm:text-sm text-muted mt-0.5">
          Update your account password and security preferences
        </p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold rounded-lg">
          {successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm font-semibold rounded-lg">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handlePasswordChange} className="flex flex-col gap-4 max-w-md">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-bold text-ink">Current Password</label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="••••••••"
            className="rounded-lg border border-border/70 bg-surface-alt/50 px-4 py-2.5 text-sm text-ink outline-none focus:border-brand"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-bold text-ink">New Password</label>
          <input
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="At least 8 characters"
            className="rounded-lg border border-border/70 bg-surface-alt/50 px-4 py-2.5 text-sm text-ink outline-none focus:border-brand"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-bold text-ink">Confirm New Password</label>
          <input
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat new password"
            className="rounded-lg border border-border/70 bg-surface-alt/50 px-4 py-2.5 text-sm text-ink outline-none focus:border-brand"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-brand hover:bg-brand-strong text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Update Password
          </button>
        </div>
      </form>
    </div>
  );
}
