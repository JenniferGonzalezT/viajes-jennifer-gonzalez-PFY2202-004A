import { renderHook, waitFor, act } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { useFetch } from './useFetch';

describe('Custom Hook useFetch', () => {
  test('obtiene los destinos desde el mock REST de MSW y actualiza estados', async () => {
    const { result } = renderHook(() => useFetch('/api/destinos'));

    expect(result.current.cargando).toBe(true);
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();

    await waitFor(() => {
      expect(result.current.cargando).toBe(false);
    });

    expect(Array.isArray(result.current.data)).toBe(true);
    expect(result.current.data.length).toBeGreaterThan(0);
    expect(result.current.error).toBeNull();
  });

  test('entrega datos al instante desde caché en memoria sin repetir la petición', async () => {
    let llamadas = 0;
    server.use(
      http.get('*/api/test-cache', () => {
        llamadas += 1;
        return HttpResponse.json([{ id: '1', nombre: 'Kioto' }]);
      }),
    );

    const primera = renderHook(() => useFetch('/api/test-cache'));
    await waitFor(() => expect(primera.result.current.cargando).toBe(false));
    expect(llamadas).toBe(1);

    const segunda = renderHook(() => useFetch('/api/test-cache'));
    expect(segunda.result.current.cargando).toBe(false);
    expect(segunda.result.current.data).toEqual([{ id: '1', nombre: 'Kioto' }]);
    expect(llamadas).toBe(1);
  });

  test('muestra mensaje específico ante un error HTTP 404', async () => {
    server.use(
      http.get('*/api/test-404', () => new HttpResponse(null, { status: 404 })),
    );

    const { result } = renderHook(() => useFetch('/api/test-404'));

    await waitFor(() => expect(result.current.cargando).toBe(false));
    expect(result.current.data).toBeNull();
    expect(result.current.error).toMatch(/Error 404/i);
  });

  test('muestra mensaje específico ante un error HTTP 500', async () => {
    server.use(
      http.get('*/api/test-500', () => new HttpResponse(null, { status: 500 })),
    );

    const { result } = renderHook(() => useFetch('/api/test-500'));

    await waitFor(() => expect(result.current.cargando).toBe(false));
    expect(result.current.error).toMatch(/Error 500/i);
  });

  test('traduce errores de red a español y permite recuperar datos con reintentar()', async () => {
    let intento = 0;
    server.use(
      http.get('*/api/test-reintento', () => {
        intento += 1;
        if (intento === 1) {
          return HttpResponse.error();
        }
        return HttpResponse.json([{ id: '9', nombre: 'Recuperado' }]);
      }),
    );

    const { result } = renderHook(() => useFetch('/api/test-reintento'));

    await waitFor(() => expect(result.current.cargando).toBe(false));
    expect(result.current.error).toMatch(/No pudimos conectar con el servidor/i);

    act(() => {
      result.current.reintentar();
    });

    await waitFor(() => expect(result.current.cargando).toBe(false));
    expect(result.current.error).toBeNull();
    expect(result.current.data).toEqual([{ id: '9', nombre: 'Recuperado' }]);
    expect(intento).toBe(2);
  });
});
