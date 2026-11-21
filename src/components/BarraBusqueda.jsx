export default function BarraBusqueda({
  id = 'buscador',
  etiqueta = 'Buscar',
  valor,
  onChange,
  placeholder = 'Buscar...',
}) {
  return (
    <div className="w-full sm:w-72">
      <label htmlFor={id} className="sr-only">
        {etiqueta}
      </label>
      <input
        id={id}
        type="search"
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2 rounded-lg border border-sky-200 bg-white text-color-oscuro shadow-sm focus:outline-none focus:ring-2 focus:ring-color-primario"
      />
    </div>
  );
}
