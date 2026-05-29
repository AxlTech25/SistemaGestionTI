import { FormEvent, useState } from "react";

import { useAuth } from "../context/AuthContext";
import { useUsers } from "../hooks/useUsers";
import type { CreateUserPayload, UserRole } from "../types/user";

const roles: UserRole[] = ["Administrador", "Tecnico", "Practicante"];

const initialForm: CreateUserPayload = {
  nombre: "",
  email: "",
  role: "Practicante",
  password: "",
  is_active: true,
};

export function UsersPage() {
  const { role } = useAuth();
  const { users, isLoading, error, create } = useUsers();
  const [form, setForm] = useState<CreateUserPayload>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (role !== "Administrador") {
    return (
      <section className="mx-auto max-w-7xl">
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
          No tienes permisos para administrar usuarios.
        </div>
      </section>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    await create(form);
    setForm(initialForm);
    setIsSubmitting(false);
  }

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-5">
        <h2 className="text-2xl font-semibold text-slate-950">Usuarios y roles</h2>
        <p className="mt-1 text-sm text-slate-600">
          Alta de cuentas operativas con rol obligatorio para control RBAC.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <form
          className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
          onSubmit={handleSubmit}
        >
          <h3 className="text-base font-semibold text-slate-950">Nuevo usuario</h3>

          <label className="mt-4 block">
            <span className="mb-1 block text-sm font-medium text-slate-700">
              Nombre
            </span>
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
              required
              type="text"
              value={form.nombre}
              onChange={(event) =>
                setForm((current) => ({ ...current, nombre: event.target.value }))
              }
            />
          </label>

          <label className="mt-4 block">
            <span className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </span>
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
              required
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((current) => ({ ...current, email: event.target.value }))
              }
            />
          </label>

          <label className="mt-4 block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Rol</span>
            <select
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
              required
              value={form.role}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  role: event.target.value as UserRole,
                }))
              }
            >
              {roles.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-4 block">
            <span className="mb-1 block text-sm font-medium text-slate-700">
              Contrasena temporal
            </span>
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
              minLength={8}
              required
              type="password"
              value={form.password}
              onChange={(event) =>
                setForm((current) => ({ ...current, password: event.target.value }))
              }
            />
          </label>

          <button
            className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Creando..." : "Crear usuario"}
          </button>
        </form>

        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          {isLoading ? (
            <div className="p-6 text-sm text-slate-600">Cargando usuarios...</div>
          ) : error ? (
            <div className="border-l-4 border-red-500 bg-red-50 p-6 text-sm text-red-700">
              {error}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Nombre
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Email
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Rol
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Estado
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {users.map((user) => (
                    <tr className="hover:bg-slate-50" key={user.id}>
                      <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-slate-950">
                        {user.nombre}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">
                        {user.email}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">
                        {user.role}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm">
                        <span
                          className={[
                            "inline-flex rounded-full px-2 py-1 text-xs font-semibold ring-1 ring-inset",
                            user.is_active
                              ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                              : "bg-slate-100 text-slate-600 ring-slate-200",
                          ].join(" ")}
                        >
                          {user.is_active ? "Activo" : "Inactivo"}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 ? (
                    <tr>
                      <td
                        className="px-4 py-8 text-center text-sm text-slate-500"
                        colSpan={4}
                      >
                        No hay usuarios registrados.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
