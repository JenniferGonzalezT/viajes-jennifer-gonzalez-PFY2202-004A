import { useState } from 'react';
import HotelCard from './HotelCard';

export default function ListaHoteles({ hoteles }) {
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  const hotelesFiltrados = soloDisponibles
    ? hoteles.filter((hotel) => hotel.disponibilidad)
    : hoteles;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="text-2xl font-bold text-color-oscuro">Hoteles</h2>
        {hoteles.length > 0 && (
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

      {hotelesFiltrados.length === 0 ? (
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-sky-100">
          <p className="text-slate-600 text-sm">
            {hoteles.length === 0
              ? 'No hay hoteles registrados para este destino en este momento.'
              : 'No hay hoteles con disponibilidad inmediata en este momento.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {hotelesFiltrados.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
}
