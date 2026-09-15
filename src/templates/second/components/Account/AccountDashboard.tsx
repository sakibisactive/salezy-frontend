"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { routes } from "@/config/routes";
import { useAuthStore } from "@/store/useAuthStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useAccountStore } from "@/store/useAccountStore";
import { updateUserAvatar } from "@/templates/second/lib/api/account";
import type {
  AccountPageData,
  AccountTabId,
  UserProfile,
} from "@/templates/second/types/account";
import type { AccountTab } from "@/templates/second/components/Account/AccountSidebar";
import AccountSidebar from "@/templates/second/components/Account/AccountSidebar";
import ProfileHeaderCard from "@/templates/second/components/Account/ProfileHeaderCard";
import PersonalDetailsForm from "@/templates/second/components/Account/PersonalDetailsForm";
import RecentOrdersCard from "@/templates/second/components/Account/RecentOrdersCard";
import AccountAddressesTab from "@/templates/second/components/Account/AccountAddressesTab";
import AccountPaymentMethodsTab from "@/templates/second/components/Account/AccountPaymentMethodsTab";
import AccountSecurityTab from "@/templates/second/components/Account/AccountSecurityTab";
import ProductCard from "@/templates/second/components/ui/ProductCard";
import type { Product } from "@/templates/second/types/product";

interface AccountDashboardProps {
  initialData: AccountPageData;
}

export default function AccountDashboard({ initialData }: AccountDashboardProps) {
  const searchParams = useSearchParams();
  const tabParam = searchParams?.get("tab") as AccountTabId | null;

  const validTabs = useMemo(() => initialData.tabs.map((tab) => tab.id), [initialData.tabs]);

  const defaultTab = initialData.tabs[0]?.id ?? "profile";
  const [selectedTab, setSelectedTab] = useState<AccountTabId | null>(null);
  const [profile, setProfile] = useState<UserProfile>(initialData.profile);

  const router = useRouter();
  const sessionUser = useAuthStore((state) => state.user);
  const authHydrated = useAuthStore((state) => state.hasHydrated);

  const wishlistIds = useWishlistStore((state) => state.ids);
  const wishlistItems = useWishlistStore((state) => state.items);
  const initAccount = useAccountStore((state) => state.initAccount);

  useEffect(() => {
    initAccount({
      profile: initialData.profile,
      addresses: initialData.addresses,
      paymentMethods: initialData.paymentMethods,
    });
  }, [initialData, initAccount]);

  useEffect(() => {
    if (!authHydrated) return;
    if (!sessionUser) router.replace(routes.signIn);
  }, [authHydrated, sessionUser, router]);

  const displayProfile: UserProfile = sessionUser
    ? {
        ...profile,
        id: sessionUser.id,
        fullName: sessionUser.fullName,
        email: sessionUser.email,
        mobile: sessionUser.mobile ?? profile.mobile,
        avatarInitials: sessionUser.avatarInitials,
      }
    : profile;

  const urlTab = tabParam && validTabs.includes(tabParam) ? tabParam : null;

  const [lastUrlTab, setLastUrlTab] = useState(tabParam);
  if (tabParam !== lastUrlTab) {
    setLastUrlTab(tabParam);
    setSelectedTab(null);
  }

  const activeTab: AccountTabId = selectedTab ?? urlTab ?? defaultTab;

  const sidebarRef = useRef<HTMLElement>(null);
  const [sidebarHeight, setSidebarHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const updateHeight = () => {
      if (sidebarRef.current && window.innerWidth >= 1024) {
        setSidebarHeight(sidebarRef.current.offsetHeight);
      } else {
        setSidebarHeight(undefined);
      }
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);

    const observer = new MutationObserver(updateHeight);
    if (sidebarRef.current) {
      observer.observe(sidebarRef.current, {
        childList: true,
        subtree: true,
        attributes: true,
      });
    }

    return () => {
      window.removeEventListener("resize", updateHeight);
      observer.disconnect();
    };
  }, []);

  const handleTabChange = (newTab: AccountTabId) => {
    setSelectedTab(newTab);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleProfileSave = (updated: UserProfile) => {
    setProfile(updated);
  };

  const handleAvatarChange = async (file: File) => {
    const result = await updateUserAvatar(file);
    if (result.success && result.avatarUrl) {
      setProfile((current) => ({ ...current, avatarUrl: result.avatarUrl }));
    }
  };

  const displayedWishlist = useMemo(() => {
    if (wishlistItems.length > 0) {
      return wishlistItems as unknown as Product[];
    }
    return initialData.wishlist.filter((item) => wishlistIds.includes(item.id));
  }, [wishlistItems, wishlistIds, initialData.wishlist]);

  const badgeCounts: Partial<Record<AccountTabId, number>> = {
    orders: initialData.orders.length,
    wishlist: wishlistIds.length,
    addresses: initialData.addresses.length,
    "payment-methods": initialData.paymentMethods.length,
  };

  const sidebarTabs: AccountTab[] = initialData.tabs.map((tab) => ({
    id: tab.id,
    label: tab.label,
    badge: tab.badgeCount ?? badgeCounts[tab.id],
  }));

  return (
    <main className="w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row items-start gap-8 xl:gap-10">
        <AccountSidebar
          ref={sidebarRef}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          tabs={sidebarTabs}
          userName={displayProfile.fullName}
          userEmail={displayProfile.email}
          avatarInitials={displayProfile.avatarInitials}
          avatarUrl={displayProfile.avatarUrl}
        />

        <div className="flex flex-1 min-w-0 flex-col gap-6 w-full">
          {activeTab === "profile" && (
            <>
              <ProfileHeaderCard
                profile={displayProfile}
                onAvatarChange={handleAvatarChange}
                onEditClick={() => {
                  const el = document.getElementById("fullName");
                  el?.focus();
                }}
              />
              <PersonalDetailsForm
                key={displayProfile.id}
                initialProfile={displayProfile}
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
                  My Wishlist ({wishlistIds.length} items)
                </h3>
                <p className="text-xs sm:text-sm text-muted mt-0.5">
                  Products you have saved for later
                </p>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto pr-1 [scrollbar-width:thin]">
                {displayedWishlist.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <p className="text-base font-semibold text-ink">Your wishlist is empty</p>
                    <p className="text-xs text-muted mt-1 max-w-xs">
                      Explore products and tap the heart icon to save your favorites here.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {displayedWishlist.map((item) => (
                      <div key={item.id} className="flex justify-center">
                        <ProductCard product={item} />
                      </div>
                    ))}
                  </div>
                )}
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
