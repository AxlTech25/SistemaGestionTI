import type { Equipo, EquipoEstado } from "../types/equipo";
import { useEquipos } from "../hooks/useEquipos";

const estadoStyles: Record<EquipoEstado, string> = {
  Activo: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Pendiente_Validacion: "bg-amber-50 text-amber-800 ring-amber-200",
  En_Mantenimiento: "bg-sky-50 text-sky-700 ring-sky-200",
  Baja: "bg-slate-100 text-slate-700 ring-slate-300",
  Almacen: "bg-indigo-50 text-indigo-700 ring-indigo-200",
};

function formatEstado(estado: EquipoEstado) {
  return estado.replace(/_/g, " ");
}

function getPredictionLabel(equipo: Equipo) {
  if (equipo.requiere_reemplazo) {
    return "Reemplazo requerido";
  }

  if (equipo.dias_prediccion_falla !== null && equipo.dias_prediccion_falla <= 40) {
    return `Falla estimada en ${equipo.dias_prediccion_falla} dias`;
  }

  return "Sin alerta";
}

export function EquiposPage() {
  const { equipos, isLoading, error } = useEquipos();

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-950">Equipos</h2>
          <p className="mt-1 text-sm text-slate-600">
            Inventario operativo con senales predictivas para toma de decisiones.
          </p>
        </div>
        <button
          className="inline-flex items-center justify-center rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          type="button"
        >
          Nuevo equipo
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        {isLoading ? (
          <div className="p-6 text-sm text-slate-600">Cargando equipos...</div>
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
                    Numero de serie
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Tipo
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Estado
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Prediccion
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Reemplazo
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {equipos.length === 0 ? (
                  <tr>
                    <td className="px-4 py-8 text-center text-sm text-slate-500" colSpan={5}>
                      No hay equipos registrados.
                    </td>
                  </tr>
                ) : (
                  equipos.map((equipo) => {
                    const isPredictiveAlert =
                      equipo.requiere_reemplazo ||
                      (equipo.dias_prediccion_falla !== null &&
                        equipo.dias_prediccion_falla <= 40);

                    return (
                      <tr
                        className={
                          equipo.requiere_reemplazo
                            ? "bg-red-50/70"
                            : isPredictiveAlert
                              ? "bg-amber-50/70"
                              : "hover:bg-slate-50"
                        }
                        key={equipo.id}
                      >
                        <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-slate-950">
                          {equipo.numero_serie}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">
                          {equipo.tipo_equipo}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-sm">
                          <span
                            className={[
                              "inline-flex rounded-full px-2 py-1 text-xs font-semibold ring-1 ring-inset",
                              estadoStyles[equipo.estado],
                            ].join(" ")}
                          >
                            {formatEstado(equipo.estado)}
                          </span>
                        </td>
                        <td
                          className={[
                            "whitespace-nowrap px-4 py-4 text-sm font-medium",
                            isPredictiveAlert ? "text-amber-800" : "text-slate-600",
                          ].join(" ")}
                        >
                          {getPredictionLabel(equipo)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-sm">
                          <span
                            className={[
                              "inline-flex rounded-full px-2 py-1 text-xs font-semibold ring-1 ring-inset",
                              equipo.requiere_reemplazo
                                ? "bg-red-100 text-red-700 ring-red-200"
                                : "bg-slate-100 text-slate-600 ring-slate-200",
                            ].join(" ")}
                          >
                            {equipo.requiere_reemplazo ? "Si" : "No"}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
