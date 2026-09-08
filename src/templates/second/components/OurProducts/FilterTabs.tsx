"use client";

import type { ProductFilterTab } from "@/templates/second/types/ourProducts";
import Tabs from "@/templates/second/components/ui/Tabs";

interface FilterTabsProps {
  tabs: ProductFilterTab[];
  activeTabId: string;
  onSelect: (tabId: string) => void;
}

export default function FilterTabs({ tabs, activeTabId, onSelect }: FilterTabsProps) {
  return (
    <Tabs
      items={tabs}
      activeId={activeTabId}
      onChange={onSelect}
      variant="pill"
    />
  );
}
