import { forwardRef } from "react";
import type { AccountTabId } from "@/templates/second/types/account";

interface AccountSidebarProps {
  activeTab: AccountTabId;
  onTabChange: (tabId: AccountTabId) => void;
  ordersCount?: number;
  wishlistCount?: number;
  userName?: string;
  userEmail?: string;
  avatarInitials?: string;
}

const AccountSidebar = forwardRef<HTMLElement, AccountSidebarProps>(function AccountSidebar(
  {
    activeTab,
    onTabChange,
    ordersCount = 0,
    wishlistCount = 0,
    userName = "Aisha Rahman",
    userEmail = "aisha.rahman@example.com",
    avatarInitials = "AR",
  },
  ref
) {
  const tabs = [
    {
      id: "profile" as AccountTabId,
      label: "Personal Details",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      id: "orders" as AccountTabId,
      label: "Orders History",
      badge: ordersCount,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
    },
    {
      id: "wishlist" as AccountTabId,
      label: "Wishlist",
      badge: wishlistCount,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      id: "addresses" as AccountTabId,
      label: "Saved Addresses",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      id: "payment-methods" as AccountTabId,
      label: "Payment Methods",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
    },
    {
      id: "settings" as AccountTabId,
      label: "Security & Settings",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  return (
    <aside ref={ref} className="w-full lg:w-[360px] xl:w-[383px] shrink-0 self-start">
      <div className="rounded-xl border border-border bg-surface p-6 shadow-xs flex flex-col gap-6">
        {/* User Mini Summary */}
        <div className="flex items-center gap-3.5 border-b border-border/40 pb-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-strong font-bold text-base">
            {avatarInitials}
          </div>
          <div className="flex flex-col min-w-0">
            <h3 className="text-base font-bold text-ink truncate">{userName}</h3>
            <p className="text-xs text-muted truncate">{userEmail}</p>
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
                    className={`group flex w-full items-center justify-between px-4 py-3 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-brand-soft text-brand-strong font-semibold shadow-2xs"
                        : "text-ink hover:bg-surface-alt hover:text-brand"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`transition-colors ${
                          isActive ? "text-brand" : "text-muted group-hover:text-brand"
                        }`}
                      >
                        {tab.icon}
                      </span>
                      <span>{tab.label}</span>
                    </div>

                    {tab.badge !== undefined && tab.badge > 0 && (
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-bold ${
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

            {/* Logout Button */}
            <li className="pt-2 mt-2 border-t border-border/40">
              <button
                type="button"
                onClick={() => {
                  if (confirm("Are you sure you want to sign out?")) {
                    window.location.href = "/sign-in";
                  }
                }}
                className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-sm sm:text-base font-medium text-danger hover:bg-danger/10 transition-colors cursor-pointer"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Sign Out</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
});

export default AccountSidebar;
