"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import type {
  AccountPageData,
  AccountTabId,
  UserProfile,
} from "@/templates/second/types/account";
import AccountSidebar from "@/templates/second/components/Account/AccountSidebar";
import ProfileHeaderCard from "@/templates/second/components/Account/ProfileHeaderCard";
import PersonalDetailsForm from "@/templates/second/components/Account/PersonalDetailsForm";
import RecentOrdersCard from "@/templates/second/components/Account/RecentOrdersCard";
import AccountAddressesTab from "@/templates/second/components/Account/AccountAddressesTab";
import AccountPaymentMethodsTab from "@/templates/second/components/Account/AccountPaymentMethodsTab";
import AccountSecurityTab from "@/templates/second/components/Account/AccountSecurityTab";
import ProductCard from "@/templates/second/components/ui/ProductCard";

const VALID_TABS: AccountTabId[] = [
  "profile",
  "orders",
  "wishlist",
  "addresses",
  "payment-methods",
  "settings",
];

interface AccountDashboardProps {
  initialData: AccountPageData;
}

export default function AccountDashboard({ initialData }: AccountDashboardProps) {
  const searchParams = useSearchParams();
  const tabParam = searchParams?.get("tab") as AccountTabId | null;

  const [activeTab, setActiveTab] = useState<AccountTabId>(
    tabParam && VALID_TABS.includes(tabParam) ? tabParam : "profile"
  );
  const [profile, setProfile] = useState<UserProfile>(initialData.profile);

  useEffect(() => {
    if (tabParam && VALID_TABS.includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  const sidebarRef = useRef<HTMLElement>(null);
  const [sidebarHeight, setSidebarHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const updateHeight = () => {
      if (sidebarRef.current && window.innerWidth >= 1024) {
        const cardEl = sidebarRef.current.firstElementChild as HTMLElement | null;
        const height = cardEl ? cardEl.offsetHeight : sidebarRef.current.offsetHeight;
        if (height > 0) {
          setSidebarHeight(height);
        }
      } else {
        setSidebarHeight(undefined);
      }
    };

    updateHeight();

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && sidebarRef.current) {
      observer = new ResizeObserver(() => {
        updateHeight();
      });
      observer.observe(sidebarRef.current);
      if (sidebarRef.current.firstElementChild) {
        observer.observe(sidebarRef.current.firstElementChild);
      }
    }

    window.addEventListener("resize", updateHeight);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const handleTabChange = (newTab: AccountTabId) => {
    setActiveTab(newTab);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleProfileSave = (updated: UserProfile) => {
    setProfile(updated);
  };

  return (
    <main className="w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row items-start gap-8 xl:gap-10">
        {/* Left Sidebar */}
        <AccountSidebar
          ref={sidebarRef}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          ordersCount={initialData.orders.length}
          wishlistCount={initialData.wishlist.length}
          userName={profile.fullName}
          userEmail={profile.email}
          avatarInitials={profile.avatarInitials}
        />

        {/* Right Tab Content */}
        <div className="flex flex-1 min-w-0 flex-col gap-6 w-full">
          {activeTab === "profile" && (
            <>
              <ProfileHeaderCard
                profile={profile}
                onEditClick={() => {
                  const el = document.getElementById("fullName");
                  el?.focus();
                }}
              />
              <PersonalDetailsForm
                initialProfile={profile}
                onSave={handleProfileSave}
              />
              <RecentOrdersCard
                orders={initialData.orders}
                onViewAllClick={() => handleTabChange("orders")}
                showAll={false}
              />
            </>
          )}

          {activeTab === "orders" && (
            <RecentOrdersCard
              orders={initialData.orders}
              showAll={true}
              title="Recent Orders"
              subtitle="Track recent shipments and order receipts"
              targetHeight={sidebarHeight}
            />
          )}

          {activeTab === "wishlist" && (
            <div
              style={sidebarHeight ? { height: `${sidebarHeight}px` } : undefined}
              className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-xs flex flex-col gap-6 lg:h-[525px]"
            >
              <div className="border-b border-border/40 pb-4 shrink-0">
                <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
                  My Wishlist ({initialData.wishlist.length} items)
                </h3>
                <p className="text-xs sm:text-sm text-muted mt-0.5">
                  Products you have saved for later
                </p>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto pr-1 [scrollbar-width:thin]">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {initialData.wishlist.map((item) => (
                    <div key={item.id} className="flex justify-center">
                      <ProductCard product={item} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "addresses" && (
            <AccountAddressesTab initialAddresses={initialData.addresses} />
          )}

          {activeTab === "payment-methods" && (
            <AccountPaymentMethodsTab
              initialMethods={initialData.paymentMethods}
            />
          )}

          {activeTab === "settings" && <AccountSecurityTab />}
        </div>
      </div>
    </main>
  );
}
