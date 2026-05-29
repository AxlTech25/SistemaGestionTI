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
    to: "/",
    roles: ["Administrador", "Tecnico", "Practicante"],
  },
  {
    label: "Equipos",
    to: "/equipos",
    roles: ["Administrador", "Tecnico", "Practicante"],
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
  const { role, setRole } = useAuth();
  const visibleItems = navigationItems.filter((item) => item.roles.includes(role));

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

      <label className="mb-6 block">
        <span className="mb-2 block text-sm font-medium text-slate-700">Rol</span>
        <select
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
          value={role}
          onChange={(event) => setRole(event.target.value as UserRole)}
        >
          <option value="Administrador">Administrador</option>
          <option value="Tecnico">Tecnico</option>
          <option value="Practicante">Practicante</option>
        </select>
      </label>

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
    </aside>
  );
}
