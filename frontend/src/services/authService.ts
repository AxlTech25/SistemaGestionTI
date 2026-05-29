import axios from "axios";

import type { AuthUser, LoginCredentials, LoginResponse } from "../types/user";

const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_BASE_URL ?? "http://localhost:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

const ACCESS_TOKEN_KEY = "sgti_access_token";
const REFRESH_TOKEN_KEY = "sgti_refresh_token";
const AUTH_USER_KEY = "sgti_auth_user";

export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await authApi.post<LoginResponse>("token/", credentials);
  return response.data;
}

export function saveSession(response: LoginResponse) {
  const user: AuthUser = {
    nombre: response.nombre,
    email: response.email,
    role: response.rol,
  };

  sessionStorage.setItem(ACCESS_TOKEN_KEY, response.access);
  sessionStorage.setItem(REFRESH_TOKEN_KEY, response.refresh);
  sessionStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));

  return user;
}

export function clearSession() {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_USER_KEY);
}

export function getAccessToken() {
  return sessionStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getStoredUser(): AuthUser | null {
  const rawUser = sessionStorage.getItem(AUTH_USER_KEY);

  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser) as AuthUser;
  } catch {
    clearSession();
    return null;
  }
}

export function getRedirectPathByRole(role: AuthUser["role"]) {
  return role === "Practicante" ? "/mis-registros" : "/dashboard";
}
