import { http, graphql, HttpResponse, delay } from 'msw';
import { db, LATENCIA_MS } from './data';

const baseUrl = import.meta.env.BASE_URL;

export const handlers = [
  // Endpoint REST: Listar destinos
  http.get(`${baseUrl}api/destinos`, async () => {
    await delay(LATENCIA_MS.destinos);
    return HttpResponse.json(db.destinos);
  }),

  // Endpoint GraphQL: Consultar vuelos y hoteles por destino
  graphql.query('GetDetallesDestino', async ({ variables }) => {
    await delay(LATENCIA_MS.detalles);
    const { destinoId } = variables;
    const detalles = db.detallesViaje[destinoId];

    if (!detalles) {
      return HttpResponse.json({
        errors: [{ message: 'No se encontraron vuelos ni hoteles para este destino.' }],
      });
    }

    return HttpResponse.json({
      data: {
        detallesDestino: detalles,
      },
    });
  }),
];
