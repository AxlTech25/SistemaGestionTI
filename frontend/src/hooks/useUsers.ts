import { useEffect, useState } from "react";

import { createUser, getUsers } from "../services/api";
import type { AppUser, CreateUserPayload } from "../types/user";

interface UseUsersState {
  users: AppUser[];
  isLoading: boolean;
  error: string | null;
  create: (payload: CreateUserPayload) => Promise<void>;
}

export function useUsers(): UseUsersState {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadUsers() {
    try {
      setIsLoading(true);
      setError(null);
      setUsers(await getUsers());
    } catch {
      setError("No fue posible cargar los usuarios.");
    } finally {
      setIsLoading(false);
    }
  }

  async function create(payload: CreateUserPayload) {
    try {
      setError(null);
      const createdUser = await createUser(payload);
      setUsers((currentUsers) => [createdUser, ...currentUsers]);
    } catch {
      setError("No fue posible crear el usuario.");
    }
  }

  useEffect(() => {
    void loadUsers();
  }, []);

  return { users, isLoading, error, create };
}
