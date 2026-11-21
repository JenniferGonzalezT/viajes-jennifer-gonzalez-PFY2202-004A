import DestinoCard from './DestinoCard';

export default function DestinoGrid({ destinos }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {destinos.map((destino) => (
        <DestinoCard key={destino.id} destino={destino} />
      ))}
    </div>
  );
}
