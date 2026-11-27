# AlbaViajes — Agencia de Viajes ✈️

## 📎 Descripción

Aplicación web SPA (Single Page Application) desarrollada con React y Vite para la asignatura **Desarrollo Frontend II (PFY2202)**. Permite explorar un catálogo de destinos turísticos y consultar en tiempo real las opciones de vuelos y hoteles disponibles mediante una **arquitectura híbrida que integra REST y GraphQL** sobre un backend simulado con **Mock Service Worker (MSW)** y **Apollo Client**.

---

## 🚀 Características Principales

- **Integración Híbrida (REST + GraphQL) con MSW:**
  - **API REST (`GET /api/destinos`):** Entrega el catálogo general de destinos con latencia simulada (`800 ms`).
  - **API GraphQL (`POST /graphql`):** Ejecuta la consulta `GetDetallesDestino($destinoId: ID!)` mediante **Apollo Client** para obtener vuelos y hoteles en una única petición con los campos exactos requeridos, evitando *over-fetching* y *under-fetching* (`1000 ms`).
  - **Configuración flexible de MSW:** Activo en desarrollo y en el build estático (GitHub Pages), desactivable mediante la variable de entorno `VITE_MSW_ENABLED=false`, con `scope` dinámico basado en `import.meta.env.BASE_URL`.

- **Custom Hook `useFetch` Optimizado:**
  - **Caché en memoria con `Map`:** Límite máximo de 20 entradas (`MAX_ENTRADAS_CACHE`) y expiración automática de 5 minutos (`TTL_CACHE_MS`) para evitar consultas repetidas al navegar entre vistas.
  - **Deduplicación de peticiones en vuelo:** Reutiliza promesas activas si múltiples componentes solicitan simultáneamente la misma URL.
  - **Prevención de fugas de memoria:** Cancelación segura con `AbortController` en el *cleanup* de `useEffect`.
  - **Manejo diferenciado de errores:** Traducción de códigos HTTP (`404`, `500`) y fallos de red a mensajes claros en español, con recuperación manual (`reintentar`) y cálculo derivado de estados sin *cascading renders*.

- **Optimización con Apollo Client (`InMemoryCache`):**
  - Cliente desacoplado en `src/graphql/client.js` con `InMemoryCache({ addTypename: false })` y endpoint dinámico.
  - **Ejecución condicional (`skip: !destinoActual`):** Evita disparar consultas GraphQL cuando el destino solicitado no existe en el catálogo REST.
  - Manejo seguro de reintentos (`refetch().catch(() => {})`) y traducción de errores de red.

- **Validación Defensiva de Datos Externos (`validators.js`):**
  - Funciones puras (`esDestinoValido`, `esVueloValido`, `esHotelValido`) que verifican tipos, cadenas no vacías y valores numéricos finitos no negativos tanto para respuestas REST como GraphQL, memoizadas con `useMemo`.
  - Guardas defensivas en componentes de interfaz (`ListaActividades`, `OpcionViajeCard`).

- **Búsqueda, Filtros y Estados Unificados:**
  - Buscador en tiempo real por ciudad o país (`BarraBusqueda`) con diferenciación entre catálogo vacío y búsqueda sin coincidencias.
  - Filtros locales independientes *"Solo disponibles"* en vuelos y hoteles (`ListaVuelos`, `ListaHoteles`).
  - Componente reutilizable `EstadoConsulta` que centraliza los estados de carga, error, vacío y contenido en toda la aplicación.

- **Enrutamiento Dinámico, Code Splitting y Accesibilidad:**
  - `BrowserRouter` configurado en `main.jsx` con `basename` normalizado y proveedores globales centralizados (`StrictMode`, `ApolloProvider`, `BrowserRouter`).
  - Rutas centralizadas en `routes.config.jsx` con carga diferida (`React.lazy` + `Suspense`) y manejo de rutas inexistentes (`404`).
  - HTML semántico y atributos ARIA (`role="status"`, `aria-live="polite"`, `aria-hidden="true"`, `role="alert"`, `sr-only`).

- **Diseño Responsivo con Tailwind CSS:**
  - Paleta personalizada *Amanecer* (`color-primario`, `color-secundario`, `color-claro`, `color-oscuro`), composición de tarjetas (`OpcionViajeCard`) y clases reutilizables en `@layer components`.

---

## 🧪 Casos de Prueba Incluidos en el Mock (`src/mocks/data.js`)

El mock incluye distintos escenarios para validar la resiliencia de la interfaz:

| Destino | Escenario simulado |
| :--- | :--- |
| **Kioto** (`/destino/1`) | Vuelos (incluye alerta de último cupo) y hoteles (disponible y sin disponibilidad). |
| **Reikiavik** (`/destino/2`) | Vuelos disponibles, sin hoteles registrados (estado vacío parcial). |
| **Cusco** (`/destino/3`) | Vuelo agotado (`0` cupos) junto con vuelo y hoteles disponibles. |
| **Patagonia** (`/destino/4`) | Sin vuelos y todos los hoteles sin disponibilidad (prueba de filtro *"Solo disponibles"*). |
| **Santorini** (`/destino/5`) | Sin vuelos ni hoteles registrados (estado vacío completo). |
| **Marrakech** (`/destino/6`) | Omitido intencionalmente en `detallesViaje` para probar el manejo de errores GraphQL y el botón **Reintentar**. |
| **ID inexistente** (`/destino/999`) | Muestra aviso de destino inexistente y omite la consulta GraphQL (`skip`). |

---

## 🛠️ Tecnologías Utilizadas

- **Core:** React 19 (`useState`, `useEffect`, `useMemo`, `Suspense`, `lazy`)
- **Build Tool:** Vite 8 (con `base` condicional para desarrollo y GitHub Pages)
- **Enrutamiento:** React Router (`react-router`)
- **Cliente GraphQL:** Apollo Client (`@apollo/client`, `graphql`)
- **API Mocking:** Mock Service Worker (`msw` v2)
- **Estilos:** Tailwind CSS v3
- **Despliegue:** GitHub Pages (`gh-pages`)
- **Testing:** Jest, React Testing Library (`@testing-library/react`, `user-event`, `jest-dom`), `jest-fixed-jsdom`, Babel y MSW (`msw/node`)

---

## 📂 Estructura del Proyecto

```text
viajes-jennifer-gonzalez-PFY2202-004A/
├── public/
│   └── mockServiceWorker.js           # Service Worker generado por MSW
├── src/
│   ├── components/
│   │   ├── BarraBusqueda.jsx          # Buscador accesible por ciudad o país
│   │   ├── BarraBusqueda.test.jsx     # Pruebas unitarias de BarraBusqueda
│   │   ├── DestinoCard.jsx            # Tarjeta de destino en el catálogo
│   │   ├── DestinoGrid.jsx            # Grilla responsiva de destinos
│   │   ├── DestinoHeader.jsx          # Encabezado con detalle del destino
│   │   ├── EstadoConsulta.jsx         # Gestor unificado de carga, error y vacío
│   │   ├── EstadoConsulta.test.jsx    # Pruebas de estados y reintento en EstadoConsulta
│   │   ├── Footer.jsx                 # Pie de página institucional
│   │   ├── HotelCard.jsx              # Tarjeta de hotel (compone OpcionViajeCard)
│   │   ├── ListaActividades.jsx       # Listado de actividades con guarda defensiva
│   │   ├── ListaHoteles.jsx           # Lista de hoteles con filtro de disponibilidad
│   │   ├── ListaHoteles.test.jsx      # Pruebas de renderizado y filtro en ListaHoteles
│   │   ├── ListaVuelos.jsx            # Lista de vuelos con filtro de disponibilidad
│   │   ├── ListaVuelos.test.jsx       # Pruebas de renderizado y filtro en ListaVuelos
│   │   ├── MensajeError.jsx           # Alerta accesible (role="alert") con reintento
│   │   ├── Navbar.jsx                 # Barra de navegación con estados activos (NavLink)
│   │   ├── OpcionViajeCard.jsx        # Tarjeta base reutilizable para vuelos y hoteles
│   │   ├── Spinner.jsx                # Indicador accesible de carga (role="status")
│   │   └── VueloCard.jsx              # Tarjeta de vuelo con estados de cupos
│   ├── graphql/
│   │   ├── client.js                  # Configuración de ApolloClient e InMemoryCache
│   │   └── queries.js                 # Definición de consulta GraphQL (GET_DETALLES_DESTINO)
│   ├── hooks/
│   │   ├── useFetch.js                # Hook REST con caché TTL, deduplicación y AbortController
│   │   └── useFetch.test.js           # Pruebas de caché, errores HTTP y reintento con MSW
│   ├── mocks/
│   │   ├── browser.js                 # Registro del worker MSW en el navegador
│   │   ├── data.js                    # Base de datos simulada y latencias configurables
│   │   ├── handlers.js                # Interceptores combinados para REST y GraphQL
│   │   └── server.js                  # Servidor MSW para pruebas en Node (Jest)
│   ├── pages/
│   │   ├── DetalleDestino.jsx         # Vista híbrida (REST + GraphQL) de vuelos y hoteles
│   │   ├── DetalleDestino.test.jsx    # Pruebas de integración REST + GraphQL (Apollo + MSW)
│   │   ├── Home.jsx                   # Catálogo principal con búsqueda en tiempo real
│   │   ├── Home.test.jsx              # Pruebas de integración del catálogo y buscador
│   │   └── NotFound.jsx               # Vista comodín para rutas no encontradas (404)
│   ├── routes/
│   │   └── routes.config.jsx          # Rutas centralizadas con React.lazy (Code Splitting)
│   ├── utils/
│   │   ├── validators.js              # Validadores puros de integridad para datos externos
│   │   └── validators.test.js         # Pruebas unitarias de los validadores de datos
│   ├── App.jsx                        # Layout principal, Routes y Suspense
│   ├── App.test.jsx                   # Pruebas de enrutamiento y ruta comodín 404
│   ├── index.css                      # Directivas de Tailwind CSS y clases @apply
│   ├── main.jsx                       # Proveedores globales e inicialización de MSW
│   └── setupTests.js                  # Configuración global de jest-dom y ciclo de vida MSW
├── babel.config.cjs                   # Transformación JSX e import.meta.env para Jest
├── eslint.config.js
├── index.html
├── jest.config.cjs                    # Configuración de Jest, JSDOM y cobertura
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── vite.config.js
```

---

## 🧪 Pruebas Unitarias e Integración

El proyecto cuenta con una suite automatizada configurada con **Jest**, **React Testing Library (`@testing-library/react`, `user-event`, `jest-dom`)** y **MSW (`msw/node`)**, reutilizando los mismos manejadores REST y GraphQL de la aplicación.

### Comandos de pruebas
```bash
# Ejecutar todas las suites de pruebas
npm test

# Ejecutar pruebas con reporte de cobertura
npm run test:coverage
```

### Resumen de cobertura (9 suites · 32 pruebas aprobadas)
| Métrica | Cobertura obtenida | Mínimo requerido |
| :--- | :--- | :--- |
| Sentencias (Stmts) | 93.86% | 50% |
| Funciones (Funcs) | 98.38% | 50% |
| Líneas (Lines) | 95.33% | 50% |
| Ramas (Branch) | 86.39% | — |

---

## ⚙️ Instrucciones de Instalación y Ejecución

Para correr este proyecto en tu entorno local, sigue estos pasos:

1. Clona este repositorio:
```bash
git clone https://github.com/JenniferGonzalezT/viajes-jennifer-gonzalez-PFY2202-004A.git
```

2. Ingresa al directorio del proyecto:
```bash
cd viajes-jennifer-gonzalez-PFY2202-004A
```

3. Instala las dependencias:
```bash
npm install
```

4. Inicia el servidor local de desarrollo:
```bash
npm run dev
```

5. Abre en tu navegador la URL indicada en la terminal (por defecto http://localhost:5173).


## 🔗 Enlaces del Proyecto

* **Repositorio en GitHub:** https://github.com/JenniferGonzalezT/viajes-jennifer-gonzalez-PFY2202-004A.git

* **Sitio Web Publicado (GitHub Pages):** https://jennifergonzalezt.github.io/viajes-jennifer-gonzalez-PFY2202-004A/
