import {
  esDestinoValido,
  esVueloValido,
  esHotelValido,
  validarDestinos,
  validarVuelos,
  validarHoteles,
} from './validators';

describe('Validadores de datos externos (validators.js)', () => {
  describe('esDestinoValido y validarDestinos', () => {
    const destinoValido = {
      id: '1',
      nombre: 'Kioto',
      pais: 'Japón',
      descripcion: 'Templos históricos y jardines.',
      actividades: ['Templo Kinkaku-ji', 'Bosque de Bambú'],
    };

    test('acepta un destino con todos los campos válidos', () => {
      expect(esDestinoValido(destinoValido)).toBe(true);
    });

    test('rechaza destinos nulos, con textos vacíos o actividades inválidas', () => {
      expect(esDestinoValido(null)).toBe(false);
      expect(esDestinoValido({ ...destinoValido, nombre: '   ' })).toBe(false);
      expect(esDestinoValido({ ...destinoValido, pais: '' })).toBe(false);
      expect(esDestinoValido({ ...destinoValido, actividades: 'no-es-array' })).toBe(false);
      expect(esDestinoValido({ ...destinoValido, actividades: ['Válida', ''] })).toBe(false);
    });

    test('validarDestinos filtra elementos corruptos y retorna [] si no recibe un arreglo', () => {
      const resultado = validarDestinos([destinoValido, null, { id: '2', nombre: '' }]);
      expect(resultado).toEqual([destinoValido]);
      expect(validarDestinos(null)).toEqual([]);
      expect(validarDestinos(undefined)).toEqual([]);
    });
  });

  describe('esVueloValido y validarVuelos', () => {
    const vueloValido = {
      id: 'v1',
      aerolinea: 'Japan Airlines',
      precio: 1200,
      fechas: '10 Nov - 20 Nov',
      disponibilidad: 5,
    };

    test('acepta vuelos válidos incluyendo disponibilidad en 0', () => {
      expect(esVueloValido(vueloValido)).toBe(true);
      expect(esVueloValido({ ...vueloValido, disponibilidad: 0, precio: 0 })).toBe(true);
    });

    test('rechaza vuelos con precios negativos, NaN o campos faltantes', () => {
      expect(esVueloValido(null)).toBe(false);
      expect(esVueloValido({ ...vueloValido, precio: -100 })).toBe(false);
      expect(esVueloValido({ ...vueloValido, precio: Number.NaN })).toBe(false);
      expect(esVueloValido({ ...vueloValido, disponibilidad: -1 })).toBe(false);
      expect(esVueloValido({ ...vueloValido, aerolinea: '' })).toBe(false);
    });

    test('validarVuelos filtra únicamente los vuelos válidos', () => {
      const resultado = validarVuelos([vueloValido, { id: 'v2', precio: -5 }]);
      expect(resultado).toEqual([vueloValido]);
      expect(validarVuelos('invalido')).toEqual([]);
    });
  });

  describe('esHotelValido y validarHoteles', () => {
    const hotelValido = {
      id: 'h1',
      nombre: 'Ryokan Sakura',
      precioNoche: 180,
      fechas: '10 Nov - 20 Nov',
      disponibilidad: true,
    };

    test('acepta hoteles válidos con disponibilidad booleana (true o false)', () => {
      expect(esHotelValido(hotelValido)).toBe(true);
      expect(esHotelValido({ ...hotelValido, disponibilidad: false })).toBe(true);
    });

    test('rechaza hoteles con disponibilidad no booleana, precio inválido, nombre o fechas vacías', () => {
      expect(esHotelValido(undefined)).toBe(false);
      expect(esHotelValido({ ...hotelValido, disponibilidad: 'si' })).toBe(false);
      expect(esHotelValido({ ...hotelValido, precioNoche: -50 })).toBe(false);
      expect(esHotelValido({ ...hotelValido, nombre: '  ' })).toBe(false);
      expect(esHotelValido({ ...hotelValido, fechas: '   ' })).toBe(false);
    });

    test('validarHoteles filtra únicamente los hoteles válidos', () => {
      const resultado = validarHoteles([hotelValido, { id: 'h2', disponibilidad: 1 }]);
      expect(resultado).toEqual([hotelValido]);
      expect(validarHoteles(null)).toEqual([]);
    });
  });
});
