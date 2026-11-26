import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import Home from './Home';

describe('Página Home (Integración REST + Buscador)', () => {
  test('muestra error si falla la API y permite recuperar los destinos al hacer clic en Reintentar', async () => {
    const user = userEvent.setup();
    let intento = 0;

    server.use(
      http.get('*/api/destinos', () => {
        intento += 1;
        if (intento === 1) {
          return new HttpResponse(null, { status: 500 });
        }
        return HttpResponse.json([
          {
            id: '1',
            nombre: 'Kioto',
            pais: 'Japón',
            descripcion: 'Templos históricos y jardines tradicionales.',
            actividades: ['Templo Kinkaku-ji'],
          },
          {
            id: '2',
            nombre: 'Patagonia',
            pais: 'Chile',
            descripcion: 'Montañas y glaciares imponentes.',
            actividades: ['Torres del Paine'],
          },
        ]);
      }),
    );

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('alert')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reintentar/i }));

    expect(await screen.findByText('Kioto')).toBeInTheDocument();
    expect(screen.getByText('Patagonia')).toBeInTheDocument();
  });

  test('filtra destinos en tiempo real y muestra estado vacío si no hay coincidencias', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Kioto')).toBeInTheDocument();

    const buscador = screen.getByRole('searchbox');
    await user.type(buscador, 'Japón');

    expect(screen.getByText('Kioto')).toBeInTheDocument();
    expect(screen.queryByText('Patagonia')).not.toBeInTheDocument();

    await user.clear(buscador);
    await user.type(buscador, 'DestinoInexistenteXYZ');

    expect(
      screen.getByText(/No encontramos destinos que coincidan con tu búsqueda/i),
    ).toBeInTheDocument();
  });
});
