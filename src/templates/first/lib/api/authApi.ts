import { resolveMock } from "@/templates/first/lib/api/client";
import { mockAuthSession, mockCurrentUser } from "@/templates/first/lib/mock/user";
import type { AuthSession, LoginPayload, User } from '@/templates/first/types';

export async function getCurrentUser(): Promise<User> {

  return resolveMock(mockCurrentUser);
}

export async function login(payload: LoginPayload): Promise<AuthSession> {

  void payload;
  return resolveMock(mockAuthSession);
}
