import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";

import {
  clearSession,
  getRedirectPathByRole,
  getStoredUser,
  login,
  saveSession,
} from "../services/authService";
import type { AuthUser, LoginCredentials, UserRole } from "../types/user";

export type { UserRole };

interface AuthContextValue {
  user: AuthUser | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  loginUser: (credentials: LoginCredentials) => Promise<string>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => getStoredUser());

  async function loginUser(credentials: LoginCredentials) {
    const response = await login(credentials);
    const authUser = saveSession(response);
    setUser(authUser);
    return getRedirectPathByRole(authUser.role);
  }

  function logout() {
    clearSession();
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      role: user?.role ?? null,
      isAuthenticated: Boolean(user),
      loginUser,
      logout,
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider.");
  }

  return context;
}
