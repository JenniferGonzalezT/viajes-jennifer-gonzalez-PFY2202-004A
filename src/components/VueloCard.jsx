import OpcionViajeCard from './OpcionViajeCard';

export default function VueloCard({ vuelo }) {
  const pocosCupos = vuelo.disponibilidad <= 3;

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
      <span
        className={`badge-estado mt-2 ${
          pocosCupos
            ? 'bg-rose-100 text-rose-800'
            : 'bg-sky-100 text-sky-800'
        }`}
      >
        {vuelo.disponibilidad} {vuelo.disponibilidad === 1 ? 'cupo disponible' : 'cupos disponibles'}
      </span>
    </OpcionViajeCard>
  );
}
