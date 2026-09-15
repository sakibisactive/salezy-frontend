"use client";

import { useEffect, useState } from "react";
import type { UserAddress } from "@/templates/second/types/account";
import Badge from "@/templates/second/components/ui/Badge";
import { useAccountStore } from "@/store/useAccountStore";

interface AccountAddressesTabProps {
  initialAddresses: UserAddress[];
}

export default function AccountAddressesTab({
  initialAddresses,
}: AccountAddressesTabProps) {
  const storeAddresses = useAccountStore((state) => state.addresses);
  const initAccount = useAccountStore((state) => state.initAccount);
  const addAddress = useAccountStore((state) => state.addAddress);
  const deleteAddress = useAccountStore((state) => state.deleteAddress);
  const setDefaultShipping = useAccountStore((state) => state.setDefaultShipping);
  const setDefaultBilling = useAccountStore((state) => state.setDefaultBilling);

  useEffect(() => {
    if (storeAddresses.length === 0 && initialAddresses.length > 0) {
      initAccount({ addresses: initialAddresses });
    }
  }, [storeAddresses.length, initialAddresses, initAccount]);

  const addresses = storeAddresses.length > 0 ? storeAddresses : initialAddresses;

  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newAddr, setNewAddr] = useState<Partial<UserAddress>>({
    type: "Home",
    recipientName: "",
    phone: "",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
    isDefaultShipping: false,
    isDefaultBilling: false,
  });

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.recipientName || !newAddr.streetAddress || !newAddr.city) return;

    addAddress({
      type: newAddr.type || "Home",
      recipientName: newAddr.recipientName || "",
      phone: newAddr.phone || "",
      streetAddress: newAddr.streetAddress || "",
      city: newAddr.city || "",
      state: newAddr.state || "",
      zipCode: newAddr.zipCode || "",
      country: newAddr.country || "United States",
      isDefaultShipping: Boolean(newAddr.isDefaultShipping),
      isDefaultBilling: Boolean(newAddr.isDefaultBilling),
    });

    setIsAddingNew(false);
    setNewAddr({
      type: "Home",
      recipientName: "",
      phone: "",
      streetAddress: "",
      city: "",
      state: "",
      zipCode: "",
      country: "United States",
      isDefaultShipping: false,
      isDefaultBilling: false,
    });
  };

  const handleSetDefault = (id: string, kind: "shipping" | "billing") => {
    if (kind === "shipping") {
      setDefaultShipping(id);
    } else {
      setDefaultBilling(id);
    }
  };

  const handleDelete = (id: string) => {
    deleteAddress(id);
  };

  return (
    <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-xs flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
            Saved Addresses
          </h3>
          <p className="text-xs sm:text-sm text-muted mt-0.5">
            Manage your delivery and billing locations
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsAddingNew(!isAddingNew)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand text-white font-semibold text-sm hover:bg-brand-strong transition-colors cursor-pointer self-start sm:self-auto"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <span>Add New Address</span>
        </button>
      </div>

      {isAddingNew && (
        <form
          onSubmit={handleAddAddress}
          className="rounded-xl border border-brand/40 bg-surface-alt/40 p-5 flex flex-col gap-4 animate-fade-in"
        >
          <h4 className="text-base font-bold text-ink">New Address Details</h4>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-muted">Address Type</label>
              <select
                value={newAddr.type}
                onChange={(e) =>
                  setNewAddr({
                    ...newAddr,
                    type: e.target.value as "Home" | "Office" | "Other",
                  })
                }
                className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none"
              >
                <option value="Home">Home</option>
                <option value="Office">Office</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-muted">Recipient Full Name</label>
              <input
                type="text"
                required
                value={newAddr.recipientName}
                onChange={(e) => setNewAddr({ ...newAddr, recipientName: e.target.value })}
                placeholder="e.g. Aisha Rahman"
                className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-muted">Contact Phone</label>
              <input
                type="tel"
                value={newAddr.phone}
                onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                placeholder="+1 (555) 019-2834"
                className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-muted">Country</label>
              <input
                type="text"
                value={newAddr.country}
                onChange={(e) => setNewAddr({ ...newAddr, country: e.target.value })}
                className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-muted">Street Address</label>
              <input
                type="text"
                required
                value={newAddr.streetAddress}
                onChange={(e) => setNewAddr({ ...newAddr, streetAddress: e.target.value })}
                placeholder="Apartment, suite, unit, building, floor, street"
                className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-muted">City</label>
              <input
                type="text"
                required
                value={newAddr.city}
                onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                placeholder="City"
                className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-muted">State</label>
                <input
                  type="text"
                  value={newAddr.state}
                  onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                  placeholder="State"
                  className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-muted">ZIP Code</label>
                <input
                  type="text"
                  value={newAddr.zipCode}
                  onChange={(e) => setNewAddr({ ...newAddr, zipCode: e.target.value })}
                  placeholder="ZIP"
                  className="h-10 rounded-lg border border-border bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-ink">
              <input
                type="checkbox"
                checked={newAddr.isDefaultShipping}
                onChange={(e) =>
                  setNewAddr({ ...newAddr, isDefaultShipping: e.target.checked })
                }
                className="h-4 w-4 rounded text-brand focus:ring-brand"
              />
              Set as default shipping address
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-ink">
              <input
                type="checkbox"
                checked={newAddr.isDefaultBilling}
                onChange={(e) =>
                  setNewAddr({ ...newAddr, isDefaultBilling: e.target.checked })
                }
                className="h-4 w-4 rounded text-brand focus:ring-brand"
              />
              Set as default billing address
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsAddingNew(false)}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold text-muted hover:text-ink cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-brand text-white text-sm font-semibold hover:bg-brand-strong cursor-pointer"
            >
              Save Address
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((address) => (
          <div
            key={address.id}
            className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-all ${
              address.isDefaultShipping
                ? "border-brand bg-brand-soft/20 shadow-2xs"
                : "border-border/60 bg-surface hover:border-border"
            }`}
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Badge variant="neutral" size="xs">
                  {address.type}
                </Badge>
                <div className="flex items-center gap-1.5">
                  {address.isDefaultShipping && (
                    <Badge variant="brand" size="xs" pill={false}>
                      Default Shipping
                    </Badge>
                  )}
                  {address.isDefaultBilling && (
                    <Badge variant="info" size="xs" pill={false}>
                      Default Billing
                    </Badge>
                  )}
                </div>
              </div>
              <h4 className="text-base font-bold text-ink mt-1">
                {address.recipientName}
              </h4>
              <p className="text-sm text-body leading-relaxed">
                {address.streetAddress}
                <br />
                {address.city}, {address.state} {address.zipCode}
                <br />
                {address.country}
              </p>
              {address.phone && (
                <p className="text-xs text-muted font-mono">{address.phone}</p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border/30 pt-3 text-xs">
              <div className="flex items-center gap-2">
                {!address.isDefaultShipping && (
                  <button
                    type="button"
                    onClick={() => handleSetDefault(address.id, "shipping")}
                    className="text-brand font-semibold hover:underline cursor-pointer"
                  >
                    Set as Shipping
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleDelete(address.id)}
                className="text-danger font-semibold hover:underline cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
