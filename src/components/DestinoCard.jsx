import { Link } from 'react-router';

export default function DestinoCard({ destino }) {
  return (
    <article className="bg-white rounded-2xl shadow-md border border-sky-100 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-2xl font-bold text-color-oscuro">{destino.nombre}</h2>
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-color-claro text-color-primario border border-sky-200">
            {destino.pais}
          </span>
        </div>

        <p className="text-slate-600 text-sm mb-4">{destino.descripcion}</p>

        <div className="mb-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Actividades populares
          </h3>
          <ul className="flex flex-wrap gap-2">
            {destino.actividades.map((actividad) => (
              <li
                key={actividad}
                className="text-xs bg-rose-50 text-color-oscuro border border-rose-200 px-2.5 py-1 rounded-md"
              >
                {actividad}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Link
        to={`/destino/${destino.id}`}
        className="btn-primario text-center block w-full"
      >
        Ver vuelos y hoteles
      </Link>
    </article>
  );
}
