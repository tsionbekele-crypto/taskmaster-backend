export type UserRole = "user" | "admin";

export interface User {
  id: string;
  username: string;
  role: UserRole;
  createdAt?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  users: User[]; // For admin to view all users
}
