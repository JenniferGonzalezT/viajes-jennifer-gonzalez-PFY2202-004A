import { useState, useEffect } from 'react';

// Reglas caché
const MAX_ENTRADAS_CACHE = 20;
const TTL_CACHE_MS = 5 * 60 * 1000;   // 5 minutos

const cache = new Map();              // (url, { data, timestamp })
const peticionesEnVuelo = new Map();  // URLs consultadas en el mismo instante

function obtenerDeCache(url) {
  const entrada = cache.get(url);
  if (!entrada) return null;

  if (Date.now() - entrada.timestamp > TTL_CACHE_MS) {
    cache.delete(url);
    return null;
  }
  return entrada.data;
}

function guardarEnCache(url, data) {
  if (cache.size >= MAX_ENTRADAS_CACHE && !cache.has(url)) {
    const primeraClave = cache.keys().next().value;
    cache.delete(primeraClave);
  }
  cache.set(url, { data, timestamp: Date.now() });
}

function traducirErrorRed(err) {
  if (err instanceof TypeError || err.message?.toLowerCase().includes('failed to fetch')) {
    return 'No pudimos conectar con el servidor. Verifica tu conexión a internet e intenta nuevamente.';
  }
  return err.message || 'Ocurrió un error inesperado al cargar los datos.';
}

export function useFetch(url) {
  const [estado, setEstado] = useState({
    urlActual: null,
    data: null,
    error: null,
  });
  const [intentos, setIntentos] = useState(0);

  // Verificar datos en caché
  const datoEnCache = url && intentos === 0 ? obtenerDeCache(url) : null;
  const tieneCache = datoEnCache !== null;

  // Función para forzar un reintento manual 
  const reintentar = () => {
    if (url) cache.delete(url); // Limpiar la entrada en caché para forzar nueva consulta
    setEstado({ urlActual: null, data: null, error: null });
    setIntentos((prev) => prev + 1);
  };

  useEffect(() => {
    // Si no hay URL o ya están los datos en caché, no se ejecuta fetch ni setState
    if (!url || (obtenerDeCache(url) !== null && intentos === 0)) {
      return;
    }

    // Asegurar que la URL contemple el prefijo base si existe en Vite
    const urlConBase = url.startsWith('/') 
      ? `${import.meta.env.BASE_URL}${url.slice(1)}` 
      : url;
    
    // Reutilizar la petición si ya existe una consulta activa para la misma URL
    let enVuelo = peticionesEnVuelo.get(urlConBase);
    if (!enVuelo) {
      const controlador = new AbortController();
      const promesa = fetch(urlConBase, { signal: controlador.signal })
        .then((res) => {
          if (!res.ok) {
            if (res.status === 404) {
              throw new Error('No encontramos el destino solicitado (Error 404).');
            }
            if (res.status === 500) {
              throw new Error('El servidor de la agencia está experimentando fallas internas (Error 500).');
            }
            throw new Error(`Error inesperado al conectar con el servidor (Código ${res.status}).`);
          }
          return res.json();
        })
        .finally(() => {
          peticionesEnVuelo.delete(urlConBase);
        });

      enVuelo = { promesa, controlador, suscriptores: 0 };
      peticionesEnVuelo.set(urlConBase, enVuelo);
    }

    enVuelo.suscriptores += 1;
    let activo = true;

    enVuelo.promesa
      .then((json) => {
        if (!activo) return;
        guardarEnCache(url, json);
        setEstado({ urlActual: url, data: json, error: null });
        if (intentos > 0) setIntentos(0); // Recuperar el uso de caché tras reintento exitoso
      })
      .catch((err) => {
        // Ignorar la cancelación intencional al desmontar el componente
        if (!activo || err.name === 'AbortError') return;
        setEstado({ urlActual: url, data: null, error: traducirErrorRed(err) });
      });

    // Cleanup function: solo aborta la red si ningún otro componente sigue esperando esta URL
    return () => {
      activo = false;
      enVuelo.suscriptores -= 1;
      if (enVuelo.suscriptores === 0) {
        enVuelo.controlador.abort();
        peticionesEnVuelo.delete(urlConBase);
      }
    };
  }, [url, intentos]);

  // Derivar los valores finales sin provocar doble renderizado
  const data = tieneCache ? datoEnCache : estado.urlActual === url ? estado.data : null;
  const error = tieneCache ? null : estado.urlActual === url ? estado.error : null;
  const cargando = Boolean(url) && !tieneCache && estado.urlActual !== url;

  return { data, cargando, error, reintentar };
}
