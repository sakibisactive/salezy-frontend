export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
}

export interface AuthSession {
  user: User;
  token: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
