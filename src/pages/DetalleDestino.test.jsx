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

    expect(await screen.findByRole('heading', { name: /kioto/i })).toBeInTheDocument();
    expect(await screen.findByText(/vuelos/i)).toBeInTheDocument();
    expect(await screen.findByText(/hoteles/i)).toBeInTheDocument();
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
  });

  test('informa cuando el ID de destino no existe', async () => {
    renderDetalle('/destino/999');

    expect(
      await screen.findByText(/El destino que buscas no existe en nuestro catálogo/i),
    ).toBeInTheDocument();
  });
});
