import OpcionViajeCard from './OpcionViajeCard';

export default function HotelCard({ hotel }) {
  return (
    <OpcionViajeCard
      titulo={hotel.nombre}
      precio={hotel.precioNoche}
      etiquetaPrecio="Por noche"
      colorPrecio="text-color-secundario"
    >
      <p className="text-sm text-slate-600 mt-1">
        <span className="font-medium text-color-oscuro">Fechas:</span> {hotel.fechas}
      </p>
      <span
        className={`badge-estado mt-2 ${
          hotel.disponibilidad
            ? 'bg-emerald-100 text-emerald-800'
            : 'bg-slate-200 text-slate-600'
        }`}
      >
        {hotel.disponibilidad ? 'Disponible' : 'Sin disponibilidad'}
      </span>
    </OpcionViajeCard>
  );
}
