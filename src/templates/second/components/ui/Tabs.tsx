"use client";

import React from "react";

export interface TabItem {
  id: string;
  label: string;
  badge?: number | string;
}

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: "pill" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Tabs({
  items,
  activeId,
  onChange,
  variant = "pill",
  className = "",
}: TabsProps) {
  if (variant === "outline") {
    return (
      <div
        role="tablist"
        className={`flex items-center gap-3 overflow-x-auto no-scrollbar scrollbar-none ${className}`.trim()}
      >
        {items.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${tab.id}`}
              type="button"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={`rounded-lg px-5 py-2.5 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm cursor-pointer ${
                isActive
                  ? "border border-brand bg-surface text-brand shadow-xs"
                  : "border border-border/30 bg-surface/80 text-body hover:border-brand/40 hover:text-ink"
              }`}
            >
              {tab.label}
              {tab.badge !== undefined && (
                <span className="ml-1.5 opacity-80">({tab.badge})</span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  // variant === "pill" (default, as in OurProducts)
  return (
    <div
      role="tablist"
      className={`flex flex-wrap items-center gap-2 sm:gap-4 ${className}`.trim()}
    >
      {items.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`tap-target rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
              isActive
                ? "bg-brand text-white shadow-xs"
                : "bg-surface-pale text-ink hover:bg-surface-muted"
            }`}
          >
            {tab.label}
            {tab.badge !== undefined && (
              <span className="ml-1.5 opacity-80">({tab.badge})</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
