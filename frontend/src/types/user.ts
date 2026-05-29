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
