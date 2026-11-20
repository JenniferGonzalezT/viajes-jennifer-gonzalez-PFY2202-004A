import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import './index.css'
import App from './App.jsx'

async function enableMocking() {

  // En un entorno productivo real con backend propio, MSW se restringe solo a desarrollo:
  if (!import.meta.env.DEV) {
    return;
  }
  // Se mantiene comentado para que el build estático desplegado en GitHub Pages
  // (modo producción) active el Service Worker y simule las respuestas de la API REST.


  const { worker } = await import('./mocks/browser');
  
  return worker.start({ 
    // Indicar a MSW la ruta exacta del worker respetando el base de Vite
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`
    },
    onUnhandledRequest: 'bypass' 
  });
}

// Configuración del cliente GraphQL
const client = new ApolloClient({
  link: new HttpLink({ uri: `${import.meta.env.BASE_URL}graphql` }),
  cache: new InMemoryCache(),
});

enableMocking()
  .catch((error) => {
    console.error('No se pudo inicializar el Mock Service Worker:', error);
  })
  .finally(() => {
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <ApolloProvider client={client}>
          <App />
        </ApolloProvider>
      </StrictMode>,
    );
  });
