import { resourceList } from "@/lib/api/resource";
import {
  mockNavActions,
  mockPrimaryNavLinks,
  mockSubNavCategories,
} from "@/templates/first/lib/mock/navigation";
import type { NavAction, NavLink, SubNavCategory } from "@/templates/first/types";

export async function getPrimaryNavLinks(): Promise<NavLink[]> {
  return resourceList<NavLink>("/layout/nav-links", mockPrimaryNavLinks);
}

export async function getNavActions(): Promise<NavAction[]> {
  return resourceList<NavAction>("/layout/nav-actions", mockNavActions);
}

export async function getSubNavCategories(): Promise<SubNavCategory[]> {
  return resourceList<SubNavCategory>("/layout/sub-nav", mockSubNavCategories);
}
