"use client";

import { forwardRef } from "react";
import { useRouter } from "next/navigation";
import type { AccountTabId } from "@/templates/second/types/account";
import { useAuthStore } from "@/templates/second/store/useAuthStore";
import { routes } from "@/config/routes";
import Avatar from "@/templates/second/components/ui/Avatar";
import {
  ProfileIcon,
  OrdersIcon,
  WishlistIcon,
  AddressesIcon,
  PaymentMethodsIcon,
  SettingsIcon,
  SignOutIcon,
} from "./icons";

export interface AccountTab {
  id: AccountTabId;
  label: string;
  /** Optional counter rendered as a pill, e.g. number of orders. */
  badge?: number;
}

interface AccountSidebarProps {
  activeTab: AccountTabId;
  onTabChange: (tabId: AccountTabId) => void;
  /** Tabs to render. Supplied by the dashboard from the account payload. */
  tabs: AccountTab[];
  userName: string;
  userEmail: string;
  avatarInitials: string;
  avatarUrl?: string;
  signOutLabel?: string;
  signOutHref?: string;
}

/** Icon per tab id, so the tab list itself stays plain data the backend can send. */
const TAB_ICONS: Record<string, React.ReactNode> = {
  profile: <ProfileIcon />,
  orders: <OrdersIcon />,
  wishlist: <WishlistIcon />,
  addresses: <AddressesIcon />,
  "payment-methods": <PaymentMethodsIcon />,
  settings: <SettingsIcon />,
};

const AccountSidebar = forwardRef<HTMLElement, AccountSidebarProps>(function AccountSidebar(
  {
    activeTab,
    onTabChange,
    tabs,
    userName,
    userEmail,
    avatarInitials,
    avatarUrl,
    signOutLabel = "Sign Out",
    signOutHref = routes.signIn,
  },
  ref
) {
  const router = useRouter();
  const signOut = useAuthStore((state) => state.signOut);

  const handleSignOut = () => {
    // Clear the session properly instead of a confirm() + hard location change.
    signOut();
    router.push(signOutHref);
  };

  return (
    <aside ref={ref} className="w-full shrink-0 self-start lg:w-[360px] xl:w-[383px]">
      <div className="flex flex-col gap-6 rounded-xl border border-border bg-surface p-6 shadow-xs">
        {/* User Mini Summary */}
        <div className="flex items-center gap-3.5 border-b border-border/40 pb-5">
          <Avatar
            src={avatarUrl}
            initials={avatarInitials}
            name={userName}
            size={48}
            className="h-12 w-12 text-base"
          />
          <div className="flex min-w-0 flex-col">
            <h3 className="truncate text-base font-bold text-ink">{userName}</h3>
            <p className="truncate text-xs text-muted">{userEmail}</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav aria-label="Account navigation">
          <ul className="flex flex-col gap-1.5">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 sm:text-base ${
                      isActive
                        ? "bg-brand-soft font-semibold text-brand-strong shadow-2xs"
                        : "text-ink hover:bg-surface-alt hover:text-brand"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`transition-colors ${
                          isActive ? "text-brand" : "text-muted group-hover:text-brand"
                        }`}
                      >
                        {TAB_ICONS[tab.id]}
                      </span>
                      <span>{tab.label}</span>
                    </span>

                    {tab.badge !== undefined && tab.badge > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                          isActive
                            ? "bg-brand text-white"
                            : "bg-surface-alt text-muted group-hover:bg-brand-soft group-hover:text-brand-strong"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}

            <li className="mt-2 border-t border-border/40 pt-2">
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-danger transition-colors hover:bg-danger/10 sm:text-base"
              >
                <SignOutIcon />
                <span>{signOutLabel}</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
});

export default AccountSidebar;
