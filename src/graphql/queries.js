import { gql } from '@apollo/client';

export const GET_DETALLES_DESTINO = gql`
  query GetDetallesDestino($destinoId: ID!) {
    detallesDestino(destinoId: $destinoId) {
      vuelos {
        id
        aerolinea
        precio
        fechas
        disponibilidad
      }
      hoteles {
        id
        nombre
        precioNoche
        fechas
        disponibilidad
      }
    }
  }
`;
