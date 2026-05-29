import axios from "axios";

import type { ApiResponse, Equipo } from "../types/equipo";
import type { AppUser, CreateUserPayload } from "../types/user";
import { getAccessToken } from "./authService";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api/v1/",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export async function getEquipos(): Promise<Equipo[]> {
  const response = await api.get<ApiResponse<Equipo[]> | Equipo[]>("equipos/");
  const payload = response.data;

  if (Array.isArray(payload)) {
    return payload;
  }

  return payload.data;
}

export async function getUsers(): Promise<AppUser[]> {
  const response = await api.get<ApiResponse<AppUser[]> | AppUser[]>("users/");
  const payload = response.data;

  if (Array.isArray(payload)) {
    return payload;
  }

  return payload.data;
}

export async function createUser(payload: CreateUserPayload): Promise<AppUser> {
  const response = await api.post<ApiResponse<AppUser> | AppUser>("users/", payload);

  if ("data" in response.data && "success" in response.data) {
    return response.data.data;
  }

  return response.data as AppUser;
}
