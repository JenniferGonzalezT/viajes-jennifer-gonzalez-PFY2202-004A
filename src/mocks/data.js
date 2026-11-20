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
  ],
  detallesViaje: {
    '1': {
      vuelos: [
        { id: 'v1', aerolinea: 'Japan Airlines', precio: 1200, fechas: '10 Nov - 24 Nov', disponibilidad: 5 },
        { id: 'v2', aerolinea: 'ANA', precio: 1150, fechas: '12 Nov - 26 Nov', disponibilidad: 2 },
      ],
      hoteles: [
        { id: 'h1', nombre: 'Ryokan Tradicional', precioNoche: 150, disponibilidad: true },
        { id: 'h2', nombre: 'Kyoto Modern Hotel', precioNoche: 90, disponibilidad: false },
      ],
    },
    '2': {
      vuelos: [
        { id: 'v3', aerolinea: 'Icelandair', precio: 800, fechas: '05 Dic - 15 Dic', disponibilidad: 10 },
      ],
      hoteles: [
        { id: 'h3', nombre: 'Glacier View Lodge', precioNoche: 200, disponibilidad: true },
      ],
    },
    '3': {
      vuelos: [
        { id: 'v4', aerolinea: 'LATAM', precio: 600, fechas: '01 Oct - 10 Oct', disponibilidad: 8 },
      ],
      hoteles: [
        { id: 'h4', nombre: 'Inca Trail Hostel', precioNoche: 40, disponibilidad: true },
        { id: 'h5', nombre: 'Cusco Palace', precioNoche: 120, disponibilidad: true },
      ],
    },
  },
};
