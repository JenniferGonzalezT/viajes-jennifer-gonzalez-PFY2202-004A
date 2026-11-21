import OpcionViajeCard from './OpcionViajeCard';

export default function VueloCard({ vuelo }) {
  const sinCupos = vuelo.disponibilidad <= 0;
  const pocosCupos = vuelo.disponibilidad > 0 && vuelo.disponibilidad <= 3;

  const claseEstado = sinCupos
    ? 'bg-slate-200 text-slate-600'
    : pocosCupos
      ? 'bg-rose-100 text-rose-800'
      : 'bg-sky-100 text-sky-800';

  const textoEstado = sinCupos
    ? 'Sin cupos disponibles'
    : `${vuelo.disponibilidad} ${vuelo.disponibilidad === 1 ? 'cupo disponible' : 'cupos disponibles'}`;

  return (
    <OpcionViajeCard
      titulo={vuelo.aerolinea}
      precio={vuelo.precio}
      etiquetaPrecio="Precio ida y vuelta"
      colorPrecio="text-color-primario"
    >
      <p className="text-sm text-slate-600 mt-1">
        <span className="font-medium text-color-oscuro">Fechas:</span> {vuelo.fechas}
      </p>
      <span className={`badge-estado mt-2 ${claseEstado}`}>
        {textoEstado}
      </span>
    </OpcionViajeCard>
  );
}
