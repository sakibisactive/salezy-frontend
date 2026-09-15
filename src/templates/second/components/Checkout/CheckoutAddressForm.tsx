"use client";

import Link from "next/link";
import { useCheckoutStore } from "@/store/useCheckoutStore";
import { useAccountStore } from "@/store/useAccountStore";
import { useAuthStore } from "@/store/useAuthStore";
import type { DistrictOption } from "@/templates/second/types/checkout";
import { ReturnArrowIcon, ChevronDownIcon } from "./icons";
import { routes } from "@/config/routes";

interface CheckoutAddressFormProps {
  returnHref?: string;
  districts: DistrictOption[];
  className?: string;
}

export default function CheckoutAddressForm({
  returnHref = routes.cart,
  districts,
  className = "",
}: CheckoutAddressFormProps) {
  const formData = useCheckoutStore((state) => state.formData);
  const errors = useCheckoutStore((state) => state.errors);
  const setField = useCheckoutStore((state) => state.setField);
  const prefillFromAddress = useCheckoutStore((state) => state.prefillFromAddress);
  const savedAddresses = useAccountStore((state) => state.addresses);
  const user = useAuthStore((state) => state.user);

  return (
    <div className={`flex flex-col gap-6 w-full ${className}`}>
      <div className="flex flex-col gap-6 rounded-xl border border-border bg-white p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        {savedAddresses.length > 0 && (
          <div className="flex flex-col gap-2 rounded-lg border border-border/50 bg-surface-alt/40 p-3.5">
            <span className="text-xs font-semibold text-muted">Prefill from saved addresses:</span>
            <div className="flex flex-wrap gap-2">
              {savedAddresses.map((addr) => (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => prefillFromAddress(addr, user?.email)}
                  className="rounded-lg border border-border/80 bg-white px-3 py-1.5 text-xs font-medium text-ink hover:border-brand hover:text-brand transition-colors cursor-pointer"
                >
                  {addr.recipientName} ({addr.type} - {addr.city})
                </button>
              ))}
            </div>
          </div>
        )}
        <form className="flex flex-col gap-5 sm:gap-6" noValidate onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="firstName" className="text-sm sm:text-base font-semibold text-ink">
                First Name<span className="text-brand">*</span>
              </label>
              <input
                id="firstName"
                type="text"
                value={formData.firstName}
                onChange={(e) => setField("firstName", e.target.value)}
                placeholder="Enter your first name"
                className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-ink-muted transition-colors focus:outline-none ${
                  errors.firstName
                    ? "border-danger ring-1 ring-danger/30"
                    : "border-border focus:border-brand"
                }`}
              />
              {errors.firstName && (
                <span className="text-xs font-medium text-danger">{errors.firstName}</span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="lastName" className="text-sm sm:text-base font-semibold text-ink">
                Last Name<span className="text-brand">*</span>
              </label>
              <input
                id="lastName"
                type="text"
                value={formData.lastName}
                onChange={(e) => setField("lastName", e.target.value)}
                placeholder="Enter your last name"
                className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-ink-muted transition-colors focus:outline-none ${
                  errors.lastName
                    ? "border-danger ring-1 ring-danger/30"
                    : "border-border focus:border-brand"
                }`}
              />
              {errors.lastName && (
                <span className="text-xs font-medium text-danger">{errors.lastName}</span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="address" className="text-sm sm:text-base font-semibold text-ink">
              Address<span className="text-brand">*</span>
            </label>
            <input
              id="address"
              type="text"
              value={formData.address}
              onChange={(e) => setField("address", e.target.value)}
              placeholder="Enter your Address"
              className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-ink-muted transition-colors focus:outline-none ${
                errors.address
                  ? "border-danger ring-1 ring-danger/30"
                  : "border-border focus:border-brand"
              }`}
            />
            {errors.address && (
              <span className="text-xs font-medium text-danger">{errors.address}</span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="upazilaThana" className="text-sm sm:text-base font-semibold text-ink">
                Upazila/Thana<span className="text-brand">*</span>
              </label>
              <input
                id="upazilaThana"
                type="text"
                value={formData.upazilaThana}
                onChange={(e) => setField("upazilaThana", e.target.value)}
                placeholder="Upazila/Thana"
                className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-ink-muted transition-colors focus:outline-none ${
                  errors.upazilaThana
                    ? "border-danger ring-1 ring-danger/30"
                    : "border-border focus:border-brand"
                }`}
              />
              {errors.upazilaThana && (
                <span className="text-xs font-medium text-danger">{errors.upazilaThana}</span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="district" className="text-sm sm:text-base font-semibold text-ink">
                District<span className="text-brand">*</span>
              </label>
              <div className="relative flex items-center">
                <select
                  id="district"
                  value={formData.district}
                  onChange={(e) => setField("district", e.target.value)}
                  className={`h-14 w-full appearance-none rounded-lg border bg-white px-4 pr-10 text-base font-medium text-ink-deep-slate transition-colors focus:outline-none cursor-pointer ${
                    errors.district
                      ? "border-danger ring-1 ring-danger/30"
                      : "border-border focus:border-brand"
                  }`}
                >
                  {districts.map((district) => (
                    <option key={district.id} value={district.name}>
                      {district.name}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink" />
              </div>
              {errors.district && (
                <span className="text-xs font-medium text-danger">{errors.district}</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="mobile" className="text-sm sm:text-base font-semibold text-ink">
                Mobile<span className="text-brand">*</span>
              </label>
              <input
                id="mobile"
                type="tel"
                value={formData.mobile}
                onChange={(e) => setField("mobile", e.target.value)}
                placeholder="Enter your mobile number"
                className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-ink-muted transition-colors focus:outline-none ${
                  errors.mobile
                    ? "border-danger ring-1 ring-danger/30"
                    : "border-border focus:border-brand"
                }`}
              />
              {errors.mobile && (
                <span className="text-xs font-medium text-danger">{errors.mobile}</span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm sm:text-base font-semibold text-ink">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={formData.email || ""}
                onChange={(e) => setField("email", e.target.value)}
                placeholder="Enter your email Address"
                className={`h-14 w-full rounded-lg border bg-white px-4 text-base text-ink placeholder:text-ink-muted transition-colors focus:outline-none ${
                  errors.email
                    ? "border-danger ring-1 ring-danger/30"
                    : "border-border focus:border-brand"
                }`}
              />
              {errors.email && (
                <span className="text-xs font-medium text-danger">{errors.email}</span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="comment" className="text-sm sm:text-base font-semibold text-ink">
              Comment
            </label>
            <textarea
              id="comment"
              rows={4}
              value={formData.comment || ""}
              onChange={(e) => setField("comment", e.target.value)}
              placeholder="Any special requirement/instruction for us?"
              className="w-full rounded-lg border border-border bg-white p-4 text-base text-ink placeholder:text-ink-muted transition-colors focus:border-brand focus:outline-none resize-none"
            />
          </div>
        </form>
      </div>

      <div>
        <Link
          href={returnHref}
          className="inline-flex h-12 items-center gap-2.5 rounded-lg border border-brand bg-white px-6 text-sm font-semibold text-brand transition-all hover:bg-brand-wash active:scale-95 shadow-2xs"
        >
          <ReturnArrowIcon className="h-4 w-4" />
          <span>Return to cart</span>
        </Link>
      </div>
    </div>
  );
}
