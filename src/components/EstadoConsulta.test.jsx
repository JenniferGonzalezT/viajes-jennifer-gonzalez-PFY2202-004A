import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { jest } from '@jest/globals';
import { MemoryRouter } from 'react-router';
import EstadoConsulta from './EstadoConsulta';

describe('Componente EstadoConsulta', () => {
  test('muestra el spinner con el mensaje de carga cuando cargando es true', () => {
    render(
      <EstadoConsulta cargando={true} error={null} mensajeCarga="Cargando destinos...">
        <p>Contenido oculto</p>
      </EstadoConsulta>,
    );

    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Cargando destinos...')).toBeInTheDocument();
    expect(screen.queryByText('Contenido oculto')).not.toBeInTheDocument();
  });

  test('muestra alerta de error, ejecuta onReintentar al hacer clic y oculta el enlace de inicio si se indica', async () => {
    const user = userEvent.setup();
    const onReintentar = jest.fn();

    render(
      <MemoryRouter>
        <EstadoConsulta
          cargando={false}
          error="Error de prueba en el servidor"
          onReintentar={onReintentar}
          mostrarInicioEnError={false}
        >
          <p>Contenido oculto</p>
        </EstadoConsulta>
      </MemoryRouter>,
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Error de prueba en el servidor')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /volver a destinos/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });

  test('muestra el mensaje vacío cuando vacio es true', () => {
    render(
      <EstadoConsulta
        cargando={false}
        error={null}
        vacio={true}
        mensajeVacio="No hay resultados disponibles."
      >
        <p>Contenido oculto</p>
      </EstadoConsulta>,
    );

    expect(screen.getByText('No hay resultados disponibles.')).toBeInTheDocument();
    expect(screen.queryByText('Contenido oculto')).not.toBeInTheDocument();
  });

  test('renderiza children cuando no hay carga, error ni estado vacío', () => {
    render(
      <EstadoConsulta cargando={false} error={null} vacio={false}>
        <p>Catálogo cargado</p>
      </EstadoConsulta>,
    );

    expect(screen.getByText('Catálogo cargado')).toBeInTheDocument();
  });
});
