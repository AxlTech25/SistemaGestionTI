import { Navigate, Outlet, useLocation } from "react-router-dom";

import { getRedirectPathByRole } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import type { UserRole } from "../types/user";

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !role) {
    return <Navigate replace state={{ from: location }} to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate replace to={getRedirectPathByRole(role)} />;
  }

  return <Outlet />;
}
