import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ListaVuelos from './ListaVuelos';

const vuelosMock = [
  { id: 'v1', aerolinea: 'LATAM', precio: 850, fechas: '10 Nov - 20 Nov', disponibilidad: 5 },
  { id: 'v2', aerolinea: 'ANA', precio: 1200, fechas: '12 Nov - 22 Nov', disponibilidad: 1 },
  { id: 'v3', aerolinea: 'Sky', precio: 600, fechas: '15 Nov - 25 Nov', disponibilidad: 0 },
];

describe('Componente ListaVuelos', () => {
  test('renderiza todos los vuelos con sus estados de disponibilidad y filtra al marcar "Solo disponibles"', async () => {
    const user = userEvent.setup();
    render(<ListaVuelos vuelos={vuelosMock} />);

    expect(screen.getByText('LATAM')).toBeInTheDocument();
    expect(screen.getByText('5 cupos disponibles')).toBeInTheDocument();
    expect(screen.getByText('ANA')).toBeInTheDocument();
    expect(screen.getByText('1 cupo disponible')).toBeInTheDocument();
    expect(screen.getByText('Sky')).toBeInTheDocument();
    expect(screen.getByText('Sin cupos disponibles')).toBeInTheDocument();

    const checkbox = screen.getByLabelText(/solo disponibles/i);
    await user.click(checkbox);

    expect(screen.getByText('LATAM')).toBeInTheDocument();
    expect(screen.getByText('ANA')).toBeInTheDocument();
    expect(screen.queryByText('Sky')).not.toBeInTheDocument();
  });

  test('muestra mensaje específico cuando no hay vuelos registrados', () => {
    render(<ListaVuelos vuelos={[]} />);

    expect(
      screen.getByText('No hay vuelos disponibles para este destino en este momento.'),
    ).toBeInTheDocument();
    expect(screen.queryByLabelText(/solo disponibles/i)).not.toBeInTheDocument();
  });

  test('muestra mensaje de filtro vacío si todos los vuelos están agotados y se marca "Solo disponibles"', async () => {
    const user = userEvent.setup();
    render(<ListaVuelos vuelos={[vuelosMock[2]]} />);

    await user.click(screen.getByLabelText(/solo disponibles/i));

    expect(
      screen.getByText('No hay vuelos con cupos disponibles en este momento.'),
    ).toBeInTheDocument();
  });
});
