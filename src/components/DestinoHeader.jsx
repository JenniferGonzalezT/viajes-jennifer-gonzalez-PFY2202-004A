import ListaActividades from './ListaActividades';

export default function DestinoHeader({ destino }) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-sky-100 p-6 sm:p-8 mb-10">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-color-oscuro">
          {destino.nombre}
        </h1>
        <span className="badge-estado bg-color-claro text-color-primario border border-sky-200">
          {destino.pais}
        </span>
      </div>

      <p className="text-slate-600 mb-4">{destino.descripcion}</p>

      <ListaActividades actividades={destino.actividades}/>
    </div>
  );
}
