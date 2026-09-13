import { resource, mutation } from "@/lib/api/resource";
import { mockAuthSession, mockCurrentUser } from "@/templates/first/lib/mock/user";
import type { AuthSession, LoginPayload, User } from "@/templates/first/types";

export async function getCurrentUser(): Promise<User> {
  return resource<User>("/account/me", mockCurrentUser, { cache: "no-store", next: undefined });
}

export async function login(payload: LoginPayload): Promise<AuthSession> {
  const res = await mutation<AuthSession, LoginPayload>("/auth/login", payload, {
    simulate: mockAuthSession,
  });
  return res.data ?? mockAuthSession;
}
