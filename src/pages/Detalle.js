import { useParams, useNavigate } from 'react-router-dom';
import { useVehicles } from '../state/VehiclesContext';

export default function Detalle() {
  const { id } = useParams();
  const nav = useNavigate();
  const { state, markWishlist } = useVehicles();
  const v = state.inventory.find(x => x.id === id);

  if (!v) return <div className="p-4">Vehículo no encontrado (puede estar en posibles compras).</div>;

  return (
    <section className="max-w-2xl mx-auto space-y-3">
      <h2 className="text-2xl font-bold">{v.marca} {v.modelo} ({v.anio})</h2>
      <p className="text-xl">${v.precio.toLocaleString('es-CL')}</p>
      <p>{v.descripcion}</p>
      <div className="flex gap-2">
        <button
          className="px-5 py-2 rounded text-white bg-gradient-to-r from-neonred to-neonblue shadow-neonblue"
          onClick={() => { markWishlist(v.id); nav('/posible-compra'); }}
        >
          Marcar como posible compra
        </button>
        <button className="px-5 py-2 rounded border" onClick={() => nav(-1)}>Volver</button>
      </div>
    </section>
  );
}
