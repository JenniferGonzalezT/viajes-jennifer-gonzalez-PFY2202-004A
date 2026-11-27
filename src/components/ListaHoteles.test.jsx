import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ListaHoteles from './ListaHoteles';

const hotelesMock = [
  { id: 'h1', nombre: 'Hotel Sakura', precioNoche: 180, fechas: '10 Nov - 20 Nov', disponibilidad: true },
  { id: 'h2', nombre: 'Hostal Norte', precioNoche: 90, fechas: '15 Nov - 25 Nov', disponibilidad: false },
];

describe('Componente ListaHoteles', () => {
  test('renderiza hoteles y filtra los disponibles al activar el checkbox', async () => {
    const user = userEvent.setup();
    render(<ListaHoteles hoteles={hotelesMock} />);

    expect(screen.getByText('Hotel Sakura')).toBeInTheDocument();
    expect(screen.getByText(/10 Nov - 20 Nov/i)).toBeInTheDocument();
    expect(screen.getByText('Disponible')).toBeInTheDocument();
    expect(screen.getByText('Hostal Norte')).toBeInTheDocument();
    expect(screen.getByText(/15 Nov - 25 Nov/i)).toBeInTheDocument();
    expect(screen.getByText('Sin disponibilidad')).toBeInTheDocument();

    await user.click(screen.getByLabelText(/solo disponibles/i));

    expect(screen.getByText('Hotel Sakura')).toBeInTheDocument();
    expect(screen.queryByText('Hostal Norte')).not.toBeInTheDocument();
  });

  test('muestra mensaje específico cuando no hay hoteles registrados', () => {
    render(<ListaHoteles hoteles={[]} />);

    expect(
      screen.getByText('No hay hoteles registrados para este destino en este momento.'),
    ).toBeInTheDocument();
  });

  test('muestra mensaje de filtro vacío si ningún hotel tiene disponibilidad inmediata', async () => {
    const user = userEvent.setup();
    render(<ListaHoteles hoteles={[hotelesMock[1]]} />);

    await user.click(screen.getByLabelText(/solo disponibles/i));

    expect(
      screen.getByText('No hay hoteles con disponibilidad inmediata en este momento.'),
    ).toBeInTheDocument();
  });
});
