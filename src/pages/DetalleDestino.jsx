import { useMemo } from 'react';
import { useParams, Link } from 'react-router';
import { useQuery } from '@apollo/client/react';
import { useFetch } from '../hooks/useFetch';
import { GET_DETALLES_DESTINO } from '../graphql/queries';
import { validarDestinos, validarVuelos, validarHoteles } from '../utils/validators';
import EstadoConsulta from '../components/EstadoConsulta';
import DestinoHeader from '../components/DestinoHeader';
import ListaVuelos from '../components/ListaVuelos';
import ListaHoteles from '../components/ListaHoteles';

export default function DetalleDestino() {
  const { id } = useParams();

  // Datos generales del destino desde REST (aprovecha la caché de useFetch)
  const {
    data: destinos,
    cargando: cargandoDestinos,
    error: errorDestinos,
    reintentar: reintentarDestinos,
  } = useFetch('/api/destinos');

  const destinosValidos = useMemo(() => validarDestinos(destinos), [destinos]);
  const destinoActual = destinosValidos.find((d) => d.id === id);

  // Vuelos y hoteles del destino desde GraphQL (solo si el destino existe)
  const {
    data: dataGraphQL,
    loading: cargandoDetalles,
    error: errorGraphQL,
    refetch,
  } = useQuery(GET_DETALLES_DESTINO, {
    variables: { destinoId: id },
    skip: !destinoActual,
  });

  const vuelos = useMemo(
    () => validarVuelos(dataGraphQL?.detallesDestino?.vuelos),
    [dataGraphQL],
  );
  const hoteles = useMemo(
    () => validarHoteles(dataGraphQL?.detallesDestino?.hoteles),
    [dataGraphQL],
  );

  const mensajeErrorGraphQL = errorGraphQL
    ? errorGraphQL.message?.toLowerCase().includes('failed to fetch')
      ? 'No pudimos conectar con el servicio de vuelos y hoteles. Intenta nuevamente.'
      : errorGraphQL.message
    : null;

  return (
    <section className="page-container">
      <Link
        to="/"
        className="text-sm font-semibold text-color-primario hover:text-color-secundario transition-colors inline-block mb-6"
      >
        ← Volver a todos los destinos
      </Link>

      <EstadoConsulta
        cargando={cargandoDestinos}
        error={errorDestinos}
        onReintentar={reintentarDestinos}
        mensajeCarga="Cargando información del destino..."
        vacio={!cargandoDestinos && !errorDestinos && !destinoActual}
        mensajeVacio="El destino que buscas no existe en nuestro catálogo."
      >
        {destinoActual && <DestinoHeader destino={destinoActual} />}
      </EstadoConsulta>

      {destinoActual && (
        <EstadoConsulta
          cargando={cargandoDetalles}
          error={mensajeErrorGraphQL}
          onReintentar={() => refetch().catch(() => {})}
          mensajeCarga="Consultando vuelos y hoteles disponibles..."
          vacio={
            !cargandoDetalles &&
            !mensajeErrorGraphQL &&
            vuelos.length === 0 &&
            hoteles.length === 0
          }
          mensajeVacio="No hay vuelos ni hoteles disponibles para este destino."
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ListaVuelos vuelos={vuelos} />
            <ListaHoteles hoteles={hoteles} />
          </div>
        </EstadoConsulta>
      )}
    </section>
  );
}
