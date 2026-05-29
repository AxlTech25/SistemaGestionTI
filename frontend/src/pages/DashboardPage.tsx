import { Link } from "react-router-dom";

const cards = [
  {
    label: "Equipos activos",
    value: "0",
    detail: "Datos conectados al endpoint de inventario",
  },
  {
    label: "Pendientes de validacion",
    value: "0",
    detail: "Registros cargados por practicantes",
  },
  {
    label: "Alertas predictivas",
    value: "0",
    detail: "Equipos con falla estimada o reemplazo sugerido",
  },
];

export function DashboardPage() {
  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-950">
            Dashboard general
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Vista inicial para seguimiento operativo y estrategico de activos TI.
          </p>
        </div>
        <Link
          className="inline-flex items-center justify-center rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          to="/equipos"
        >
          Ver equipos
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <article
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            key={card.label}
          >
            <p className="text-sm font-medium text-slate-600">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-950">
              {card.value}
            </p>
            <p className="mt-2 text-sm text-slate-500">{card.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
