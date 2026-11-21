import VueloCard from './VueloCard';

export default function ListaVuelos({ vuelos }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-color-oscuro mb-4">Vuelos</h2>

      {vuelos.length === 0 ? (
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-sky-100">
          <p className="text-slate-600 text-sm">
            No hay vuelos disponibles para este destino en este momento.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {vuelos.map((vuelo) => (
            <VueloCard key={vuelo.id} vuelo={vuelo} />
          ))}
        </div>
      )}
    </div>
  );
}
