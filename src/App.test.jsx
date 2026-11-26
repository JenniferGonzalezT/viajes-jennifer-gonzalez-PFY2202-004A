import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import App from './App';

function renderApp(rutaInicial = '/') {
  const client = new ApolloClient({
    link: new HttpLink({ uri: '/graphql' }),
    cache: new InMemoryCache(),
  });

  return render(
    <ApolloProvider client={client}>
      <MemoryRouter initialEntries={[rutaInicial]}>
        <App />
      </MemoryRouter>
    </ApolloProvider>,
  );
}

describe('Aplicación principal (App y Enrutamiento)', () => {
  test('renderiza el Navbar, Footer y la vista Home en la ruta raíz "/"', async () => {
    renderApp('/');

    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  test('muestra la página 404 (NotFound) al navegar a una ruta inexistente', async () => {
    renderApp('/ruta-que-no-existe');

    expect(await screen.findByText('404')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /volver/i })).toBeInTheDocument();
  });
});
