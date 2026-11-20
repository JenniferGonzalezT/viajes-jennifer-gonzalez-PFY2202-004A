import Spinner from './Spinner';
import MensajeError from './MensajeError';

export default function EstadoConsulta({
  cargando,
  error,
  onReintentar,
  mensajeCarga = 'Cargando...',
  vacio = false,
  mensajeVacio = 'No se encontraron resultados disponibles.',
  mostrarInicioEnError = true,
  children,
}) {
  if (cargando) {
    return <Spinner mensaje={mensajeCarga} />;
  }

  if (error) {
    return (
      <MensajeError
        mensaje={error}
        onReintentar={onReintentar}
        mostrarInicio={mostrarInicioEnError}
      />
    );
  }

  if (vacio) {
    return (
      <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-sky-100">
        <p className="text-slate-600 text-base">{mensajeVacio}</p>
      </div>
    );
  }

  return children;
}
