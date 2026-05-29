export type UserRole = "Administrador" | "Tecnico" | "Practicante";

export interface AppUser {
  id: number;
  nombre: string;
  email: string;
  role: UserRole;
  is_active: boolean;
  date_joined: string;
}

export interface CreateUserPayload {
  nombre: string;
  email: string;
  role: UserRole;
  password: string;
  is_active?: boolean;
}

export interface AuthUser {
  nombre: string;
  email: string;
  role: UserRole;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  access: string;
  refresh: string;
  rol: UserRole;
  email: string;
  nombre: string;
}
