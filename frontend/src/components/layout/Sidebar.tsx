import { NavLink } from "react-router-dom";

import { useAuth, type UserRole } from "../../context/AuthContext";

interface NavigationItem {
  label: string;
  to: string;
  roles: UserRole[];
}

const navigationItems: NavigationItem[] = [
  {
    label: "Dashboard",
    to: "/dashboard",
    roles: ["Administrador", "Tecnico"],
  },
  {
    label: "Equipos",
    to: "/equipos",
    roles: ["Administrador", "Tecnico", "Practicante"],
  },
  {
    label: "Mis registros",
    to: "/mis-registros",
    roles: ["Practicante"],
  },
  {
    label: "Usuarios",
    to: "/usuarios",
    roles: ["Administrador"],
  },
  {
    label: "Mantenimientos",
    to: "/mantenimientos",
    roles: ["Administrador", "Tecnico"],
  },
  {
    label: "Licencias",
    to: "/licencias",
    roles: ["Administrador", "Tecnico"],
  },
];

export function Sidebar() {
  const { role, user, logout } = useAuth();
  const visibleItems = navigationItems.filter(
    (item) => role && item.roles.includes(role),
  );

  return (
    <aside className="flex h-full w-full flex-col border-r border-slate-200 bg-white px-4 py-5 md:w-72">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
          Gestion TI
        </p>
        <h1 className="mt-1 text-xl font-semibold text-slate-950">
          Activos Institucionales
        </h1>
      </div>

      <div className="mb-6 rounded-md border border-slate-200 bg-slate-50 p-3">
        <p className="text-sm font-semibold text-slate-950">
          {user?.nombre || user?.email}
        </p>
        <p className="mt-1 text-xs font-medium text-slate-600">{role}</p>
      </div>

      <nav className="flex flex-col gap-1">
        {visibleItems.map((item) => (
          <NavLink
            className={({ isActive }) =>
              [
                "rounded-md px-3 py-2 text-sm font-medium transition",
                isActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
              ].join(" ")
            }
            key={item.to}
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button
        className="mt-auto rounded-md px-3 py-2 text-left text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
        type="button"
        onClick={logout}
      >
        Cerrar sesion
      </button>
    </aside>
  );
}
