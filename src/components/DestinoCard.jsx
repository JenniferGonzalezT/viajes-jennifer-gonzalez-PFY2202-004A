import { Link } from 'react-router';
import ListaActividades from './ListaActividades';

export default function DestinoCard({ destino }) {
  return (
    <article className="bg-white rounded-2xl shadow-md border border-sky-100 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-2xl font-bold text-color-oscuro">{destino.nombre}</h2>
          <span className="badge-estado bg-color-claro text-color-primario border border-sky-200">
            {destino.pais}
          </span>
        </div>

        <p className="text-slate-600 text-sm mb-4">{destino.descripcion}</p>

        <div className="mb-6">
          <ListaActividades actividades={destino.actividades} mostrarTitulo/>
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
