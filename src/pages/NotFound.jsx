import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="page-container text-center">
      <p className="text-6xl font-bold text-color-primario mb-4">404</p>
      <h1 className="text-3xl font-bold text-color-oscuro mb-3">
        Página no encontrada
      </h1>
      <p className="text-slate-600 mb-8">
        La ruta que intentas visitar no existe o fue movida. Vuelve al inicio para explorar nuestros destinos.
      </p>
      <Link to="/" className="btn-primario inline-block">
        Volver a destinos
      </Link>
    </section>
  );
}
