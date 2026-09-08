import type { AuthSession, User } from '@/templates/first/types';

export const mockCurrentUser: User = {
  id: "usr_1",
  name: "Jane Cooper",
  email: "jane.cooper@example.com",
  avatarUrl: null,
};

export const mockAuthSession: AuthSession = {
  user: mockCurrentUser,
  token: "mock-token",
};
