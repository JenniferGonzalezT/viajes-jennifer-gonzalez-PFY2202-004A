export default function ListaActividades({ actividades = [], mostrarTitulo = false }) {
  if (actividades.length === 0) return null;
  
  return (
    <div>
      {mostrarTitulo && (
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
          Actividades populares
        </h3>
      )}
      <ul className="flex flex-wrap gap-2">
        {actividades.map((actividad) => (
          <li
            key={actividad}
            className="text-xs bg-rose-50 text-color-oscuro border border-rose-200 px-2.5 py-1 rounded-md"
          >
            {actividad}
          </li>
        ))}
      </ul>
    </div>
  );
}
