import { useState, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch';
import { validarDestinos } from '../utils/validators';
import EstadoConsulta from '../components/EstadoConsulta';
import BarraBusqueda from '../components/BarraBusqueda';
import DestinoGrid from '../components/DestinoGrid';

export default function Home() {
  const { data: destinos, cargando, error, reintentar } = useFetch('/api/destinos');
  const [busqueda, setBusqueda] = useState('');

  const destinosValidos = useMemo(() => validarDestinos(destinos), [destinos]);

  const destinosFiltrados = destinosValidos.filter((destino) => {
    const termino = busqueda.trim().toLowerCase();
    return (
      destino.nombre.toLowerCase().includes(termino) ||
      destino.pais.toLowerCase().includes(termino)
    );
  });

  return (
    <section className="page-container">
      <div className="bg-gradient-to-r from-color-primario to-color-secundario text-white rounded-2xl p-8 sm:p-12 mb-10 shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">
          Planifica tu próximo viaje con AlbaViajes
        </h1>
        <p className="text-white/90 max-w-2xl text-base sm:text-lg">
          Explora nuestros destinos disponibles y consulta en tiempo real las opciones de vuelos y hoteles para cada ciudad.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold text-color-oscuro">
          Destinos Disponibles
        </h2>

        <BarraBusqueda
          id="buscador-destinos"
          etiqueta="Buscar por destino o país"
          valor={busqueda}
          onChange={setBusqueda}
          placeholder="Buscar por ciudad o país..."
        />
      </div>

      <EstadoConsulta
        cargando={cargando}
        error={error}
        onReintentar={reintentar}
        mensajeCarga="Cargando destinos disponibles..."
        vacio={!cargando && !error && destinosFiltrados.length === 0}
        mensajeVacio={
          busqueda.trim()
            ? 'No encontramos destinos que coincidan con tu búsqueda.'
            : 'No hay destinos disponibles en este momento.'
        }
        mostrarInicioEnError={false}
      >
        <DestinoGrid destinos={destinosFiltrados} />
      </EstadoConsulta>
    </section>
  );
}
