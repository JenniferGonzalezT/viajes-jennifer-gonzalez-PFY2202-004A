import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import DetalleDestino from './DetalleDestino';

function renderDetalle(rutaInicial) {
  const client = new ApolloClient({
    link: new HttpLink({ uri: '/graphql' }),
    cache: new InMemoryCache(),
  });

  return render(
    <ApolloProvider client={client}>
      <MemoryRouter initialEntries={[rutaInicial]}>
        <Routes>
          <Route path="/destino/:id" element={<DetalleDestino />} />
        </Routes>
      </MemoryRouter>
    </ApolloProvider>,
  );
}

describe('Página DetalleDestino (Integración REST + GraphQL)', () => {
  test('carga información del destino, vuelos y hoteles desde MSW', async () => {
    renderDetalle('/destino/1');
  
    // Espera la respuesta REST (encabezado del destino)
    expect(await screen.findByRole('heading', { name: /kioto/i })).toBeInTheDocument();
    expect(screen.getByText(/japón/i)).toBeInTheDocument();
    expect(screen.getByText(/Templos milenarios, jardines zen y tradición japonesa\./i)).toBeInTheDocument();
    expect(screen.getByText(/Visitar templos/i)).toBeInTheDocument();
  
    // Espera la respuesta GraphQL (vuelos y hoteles)
    expect(await screen.findByText(/vuelos/i)).toBeInTheDocument();
    expect(await screen.findByText(/hoteles/i)).toBeInTheDocument();
    expect(await screen.findByText(/japan airlines/i)).toBeInTheDocument();
  
    // Datos específicos de vuelos
    expect(screen.getByText(/10 Nov - 24 Nov/i)).toBeInTheDocument();
    expect(screen.getByText(/5 cupos disponibles/i)).toBeInTheDocument();
    expect(screen.getByText(/\$1\.200 USD/i)).toBeInTheDocument();
  
    expect(screen.getByText(/^ANA$/i)).toBeInTheDocument();
    expect(screen.getByText(/12 Nov - 26 Nov/i)).toBeInTheDocument();
    expect(screen.getByText(/1 cupo disponible/i)).toBeInTheDocument();
    expect(screen.getByText(/\$1\.150 USD/i)).toBeInTheDocument();
  
    // Datos específicos de hoteles
    expect(screen.getByText(/ryokan tradicional/i)).toBeInTheDocument();
    expect(screen.getByText(/10 Nov - 25 Nov/i)).toBeInTheDocument();
    expect(screen.getByText(/^Disponible$/i)).toBeInTheDocument();
    expect(screen.getByText(/\$150 USD/i)).toBeInTheDocument();
  
    expect(screen.getByText(/kyoto modern hotel/i)).toBeInTheDocument();
    expect(screen.getByText(/05 Nov - 23 Nov/i)).toBeInTheDocument();
    expect(screen.getByText(/^Sin disponibilidad$/i)).toBeInTheDocument();
    expect(screen.getByText(/\$90 USD/i)).toBeInTheDocument();
  });

  test('muestra error GraphQL si falla la consulta de vuelos/hoteles y permite reintentar', async () => {
    const user = userEvent.setup();

    server.use(
      graphql.query(
        'GetDetallesDestino',
        () =>
          HttpResponse.json({
            errors: [{ message: 'Fallo temporal en el servicio de reservas' }],
          }),
        { once: true },
      ),
    );

    renderDetalle('/destino/1');

    expect(await screen.findByRole('alert')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reintentar/i }));

    expect(await screen.findByText(/vuelos/i)).toBeInTheDocument();
    expect(await screen.findByText(/hoteles/i)).toBeInTheDocument();

    expect(await screen.findByText(/japan airlines/i)).toBeInTheDocument();
    expect(screen.getByText(/ryokan tradicional/i)).toBeInTheDocument();
  });

  test('informa cuando el ID de destino no existe', async () => {
    renderDetalle('/destino/999');

    expect(
      await screen.findByText(/El destino que buscas no existe en nuestro catálogo/i),
    ).toBeInTheDocument();
  });
});
