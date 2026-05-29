import { useEffect, useState } from "react";

import { getEquipos } from "../services/api";
import type { Equipo } from "../types/equipo";

interface UseEquiposState {
  equipos: Equipo[];
  isLoading: boolean;
  error: string | null;
}

export function useEquipos(): UseEquiposState {
  const [equipos, setEquipos] = useState<Equipo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadEquipos() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getEquipos();

        if (isMounted) {
          setEquipos(data);
        }
      } catch {
        if (isMounted) {
          setError("No fue posible cargar los equipos.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadEquipos();

    return () => {
      isMounted = false;
    };
  }, []);

  return { equipos, isLoading, error };
}
