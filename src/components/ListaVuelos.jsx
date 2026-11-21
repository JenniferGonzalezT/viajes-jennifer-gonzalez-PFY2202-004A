import { useState } from 'react';
import VueloCard from './VueloCard';

export default function ListaVuelos({ vuelos }) {
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  const vuelosFiltrados = soloDisponibles
    ? vuelos.filter((vuelo) => vuelo.disponibilidad > 0)
    : vuelos;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="text-2xl font-bold text-color-oscuro">Vuelos</h2>
        {vuelos.length > 0 && (
          <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={soloDisponibles}
              onChange={(e) => setSoloDisponibles(e.target.checked)}
              className="rounded accent-color-primario focus:ring-color-primario"
            />
            Solo disponibles
          </label>
        )}
      </div>

      {vuelosFiltrados.length === 0 ? (
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-sky-100">
          <p className="text-slate-600 text-sm">
            {vuelos.length === 0
              ? 'No hay vuelos disponibles para este destino en este momento.'
              : 'No hay vuelos con cupos disponibles en este momento.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {vuelosFiltrados.map((vuelo) => (
            <VueloCard key={vuelo.id} vuelo={vuelo} />
          ))}
        </div>
      )}
    </div>
  );
}
