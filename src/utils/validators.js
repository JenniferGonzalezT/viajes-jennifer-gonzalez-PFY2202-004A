const esTextoNoVacio = (valor) =>
  typeof valor === 'string' && valor.trim().length > 0;

const esNumeroNoNegativo = (valor) =>
  typeof valor === 'number' && Number.isFinite(valor) && valor >= 0;

export const esDestinoValido = (destino) =>
  Boolean(
    destino &&
      typeof destino === 'object' &&
      esTextoNoVacio(destino.id) &&
      esTextoNoVacio(destino.nombre) &&
      esTextoNoVacio(destino.pais) &&
      typeof destino.descripcion === 'string' &&
      Array.isArray(destino.actividades) &&
      destino.actividades.every(esTextoNoVacio),
  );

export const esVueloValido = (vuelo) =>
  Boolean(
    vuelo &&
      typeof vuelo === 'object' &&
      esTextoNoVacio(vuelo.id) &&
      esTextoNoVacio(vuelo.aerolinea) &&
      esNumeroNoNegativo(vuelo.precio) &&
      esTextoNoVacio(vuelo.fechas) &&
      esNumeroNoNegativo(vuelo.disponibilidad),
  );

export const esHotelValido = (hotel) =>
  Boolean(
    hotel &&
      typeof hotel === 'object' &&
      esTextoNoVacio(hotel.id) &&
      esTextoNoVacio(hotel.nombre) &&
      esNumeroNoNegativo(hotel.precioNoche) &&
      esTextoNoVacio(hotel.fechas) &&
      typeof hotel.disponibilidad === 'boolean',
  );

const filtrarValidos = (lista, validador) =>
  Array.isArray(lista) ? lista.filter(validador) : [];

export const validarDestinos = (destinos) =>
  filtrarValidos(destinos, esDestinoValido);

export const validarVuelos = (vuelos) =>
  filtrarValidos(vuelos, esVueloValido);

export const validarHoteles = (hoteles) =>
  filtrarValidos(hoteles, esHotelValido);
