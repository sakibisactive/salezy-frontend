import { resolveMock } from "@/templates/first/lib/api/client";
import {
  mockNavActions,
  mockPrimaryNavLinks,
  mockSubNavCategories,
} from "@/templates/first/lib/mock/navigation";
import type { NavAction, NavLink, SubNavCategory } from '@/templates/first/types';

export async function getPrimaryNavLinks(): Promise<NavLink[]> {

  return resolveMock(mockPrimaryNavLinks);
}

export async function getNavActions(): Promise<NavAction[]> {

  return resolveMock(mockNavActions);
}

export async function getSubNavCategories(): Promise<SubNavCategory[]> {

  return resolveMock(mockSubNavCategories);
}
