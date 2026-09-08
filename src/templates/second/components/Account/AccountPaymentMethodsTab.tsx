"use client";

import { useState } from "react";
import type { UserPaymentMethod } from "@/templates/second/types/account";

interface AccountPaymentMethodsTabProps {
  initialMethods: UserPaymentMethod[];
}

export default function AccountPaymentMethodsTab({
  initialMethods,
}: AccountPaymentMethodsTabProps) {
  const [methods, setMethods] = useState<UserPaymentMethod[]>(initialMethods);

  return (
    <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-xs flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
            Payment Methods
          </h3>
          <p className="text-xs sm:text-sm text-muted mt-0.5">
            Manage your saved credit cards and mobile wallets
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {methods.map((method) => (
          <div
            key={method.id}
            className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-all ${
              method.isDefault
                ? "border-brand bg-brand-soft/20 shadow-2xs"
                : "border-border/60 bg-surface hover:border-border"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-14 rounded-lg bg-surface-alt border border-border/40 flex items-center justify-center font-bold text-xs uppercase text-ink">
                  {method.type === "credit-card"
                    ? method.cardBrand || "Card"
                    : method.mfsProvider || "MFS"}
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-ink">
                    {method.type === "credit-card"
                      ? `•••• •••• •••• ${method.cardLast4}`
                      : method.mfsNumber}
                  </h4>
                  {method.cardExpiry && (
                    <p className="text-xs text-muted">Expires {method.cardExpiry}</p>
                  )}
                </div>
              </div>
              {method.isDefault && (
                <span className="text-[11px] font-bold text-brand bg-brand-soft px-2 py-0.5 rounded">
                  Default
                </span>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border/30 pt-3 text-xs">
              <span className="text-muted">{method.holderName || "Verified"}</span>
              <button
                type="button"
                onClick={() => setMethods(methods.filter((m) => m.id !== method.id))}
                className="text-danger font-semibold hover:underline cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
