export default function OpcionViajeCard({
  titulo,
  precio,
  etiquetaPrecio,
  colorPrecio = 'text-color-primario',
  children,
}) {
  return (
    <article className="bg-white rounded-xl shadow-sm border border-sky-100 p-5 sm:min-h-[128px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h3 className="text-lg font-bold text-color-oscuro">{titulo}</h3>
        {children}
      </div>

      <div className="sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
        <p className="text-xs text-slate-500">{etiquetaPrecio}</p>
        <p className={`text-2xl font-bold ${colorPrecio}`}>
          ${typeof precio === 'number' ? precio.toLocaleString('es-CL') : '—'} USD
        </p>
      </div>
    </article>
  );
}
