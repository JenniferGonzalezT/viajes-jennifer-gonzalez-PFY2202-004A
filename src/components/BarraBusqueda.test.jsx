import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { jest } from '@jest/globals';
import BarraBusqueda from './BarraBusqueda';

describe('Componente BarraBusqueda', () => {
  test('asocia correctamente la etiqueta accesible y notifica cambios al escribir', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <BarraBusqueda
        id="buscador-test"
        etiqueta="Buscar destino"
        valor=""
        onChange={onChange}
        placeholder="Buscar por ciudad..."
      />,
    );

    const input = screen.getByLabelText('Buscar destino');
    expect(input).toHaveAttribute('placeholder', 'Buscar por ciudad...');

    await user.type(input, 'Kioto');
    expect(onChange).toHaveBeenCalledTimes(5);
    expect(onChange).toHaveBeenLastCalledWith('o');
  });
});
