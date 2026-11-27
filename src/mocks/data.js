// Latencias configurables por endpoint (en milisegundos)
export const LATENCIA_MS = {
  destinos: 800,
  detalles: 1000,
};

export const db = {
  destinos: [
    {
      id: '1',
      nombre: 'Kioto',
      pais: 'Japón',
      descripcion: 'Templos milenarios, jardines zen y tradición japonesa.',
      actividades: ['Visitar templos', 'Ceremonia del té', 'Ver cerezos en flor'],
    },
    {
      id: '2',
      nombre: 'Reikiavik',
      pais: 'Islandia',
      descripcion: 'Paisajes volcánicos, aguas termales y cielos boreales.',
      actividades: ['Auroras boreales', 'Baños termales', 'Senderismo en glaciares'],
    },
    {
      id: '3',
      nombre: 'Cusco',
      pais: 'Perú',
      descripcion: 'Capital histórica del Imperio Inca y puerta a Machu Picchu.',
      actividades: ['Machu Picchu', 'Camino Inca', 'Explorar Valle Sagrado'],
    },
    {
      id: '4',
      nombre: 'Patagonia',
      pais: 'Chile',
      descripcion: 'Glaciares imponentes, montañas graníticas y senderos australes.',
      actividades: ['Torres del Paine', 'Navegación en glaciares', 'Trekking'],
    },
    {
      id: '5',
      nombre: 'Santorini',
      pais: 'Grecia',
      descripcion: 'Atardeceres sobre el mar Egeo y arquitectura blanca en acantilados.',
      actividades: ['Paseo por Oia', 'Catamarán al atardecer', 'Viñedos volcánicos'],
    },
    {
      id: '6',
      nombre: 'Marrakech',
      pais: 'Marruecos',
      descripcion: 'Zocos vibrantes, palacios históricos y puertas al desierto.',
      actividades: ['Plaza Jemaa el-Fna', 'Jardín Majorelle', 'Excursión al Sahara'],
    },
  ],
  detallesViaje: {
    '1': {
      vuelos: [
        { id: 'v1', aerolinea: 'Japan Airlines', precio: 1200, fechas: '10 Nov - 24 Nov', disponibilidad: 5 },
        { id: 'v2', aerolinea: 'ANA', precio: 1150, fechas: '12 Nov - 26 Nov', disponibilidad: 1 },
      ],
      hoteles: [
        { id: 'h1', nombre: 'Ryokan Tradicional', precioNoche: 150, fechas: '10 Nov - 25 Nov', disponibilidad: true },
        { id: 'h2', nombre: 'Kyoto Modern Hotel', precioNoche: 90, fechas: '05 Nov - 23 Nov', disponibilidad: false },
      ],
    },
    // Caso borde: Con vuelos disponibles, pero sin hoteles registrados
    '2': {
      vuelos: [
        { id: 'v3', aerolinea: 'Icelandair', precio: 800, fechas: '05 Dic - 15 Dic', disponibilidad: 10 },
      ],
      hoteles: [],
    },
    '3': {
      vuelos: [
        { id: 'v4', aerolinea: 'LATAM', precio: 600, fechas: '01 Oct - 10 Oct', disponibilidad: 8 },
        { id: 'v5', aerolinea: 'Sky Airline', precio: 540, fechas: '03 Oct - 12 Oct', disponibilidad: 0 },
      ],
      hoteles: [
        { id: 'h4', nombre: 'Inca Trail Hostel', precioNoche: 40, fechas: '01 Oct - 12 Oct', disponibilidad: true },
        { id: 'h5', nombre: 'Cusco Palace', precioNoche: 120, fechas: '03 Oct - 18 Oct', disponibilidad: true },
      ],
    },
    // Caso borde: Sin vuelos y todos los hoteles agotados
    '4': {
      vuelos: [],
      hoteles: [
        { id: 'h6', nombre: 'Refugio Torres del Paine', precioNoche: 180, fechas: '01 Sep - 12 Sep', disponibilidad: false },
        { id: 'h7', nombre: 'Hotel Lago Grey', precioNoche: 240, fechas: '03 Sep - 25 Sep', disponibilidad: false },
      ],
    },
    // Caso borde: Sin vuelos ni hoteles disponibles
    '5': {
      vuelos: [],
      hoteles: [],
    },
    // Caso borde: El destino '6' (Marrakech) se omite intencionalmente
    // para probar la respuesta de error desde GraphQL y el botón Reintentar.
  },
};
