import { Navigate, Route, Routes } from "react-router-dom";

import { ProtectedRoute } from "./components/ProtectedRoute";
import { Layout } from "./components/layout/Layout";
import { DashboardPage } from "./pages/DashboardPage";
import { EquiposPage } from "./pages/EquiposPage";
import { LoginPage } from "./pages/LoginPage";
import { MisRegistrosPage } from "./pages/MisRegistrosPage";
import { UsersPage } from "./pages/UsersPage";

export function App() {
  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route index element={<Navigate replace to="/dashboard" />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="equipos" element={<EquiposPage />} />
          <Route path="mis-registros" element={<MisRegistrosPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["Administrador"]} />}>
        <Route element={<Layout />}>
          <Route path="usuarios" element={<UsersPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["Administrador", "Tecnico"]} />}>
        <Route element={<Layout />}>
          <Route path="mantenimientos" element={<DashboardPage />} />
          <Route path="licencias" element={<DashboardPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate replace to="/" />} />
    </Routes>
  );
}
