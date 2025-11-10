import { useVehicles } from '../state/VehiclesContext';

export default function PosibleCompra() {
  const { state, unmarkWishlist } = useVehicles();
  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Posibles compras</h2>
      {state.wishlist.length === 0 ? (
        <p>No hay vehículos marcados.</p>
      ) : (
        <ul className="space-y-3">
          {state.wishlist.map(v => (
            <li key={v.id} className="border rounded p-3 flex items-center justify-between">
              <div>
                <div className="font-semibold">{v.marca} {v.modelo} ({v.anio})</div>
                <div className="text-sm text-gray-600">${v.precio.toLocaleString('es-CL')}</div>
              </div>
              <button
                className="px-4 py-2 rounded border border-neonred text-neonred hover:bg-neonred hover:text-white transition"
                onClick={() => unmarkWishlist(v.id)}
              >
                Desmarcar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
