import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useVehicles } from '../state/VehiclesContext';

export default function Listar() {
  const { state } = useVehicles();
  const [fMarca, setFMarca] = useState('');
  const [minAnio, setMinAnio] = useState('');
  const [maxPrecio, setMaxPrecio] = useState('');

  const filtrados = useMemo(() => {
    return state.inventory.filter(v =>
      (fMarca ? v.marca.toLowerCase().includes(fMarca.toLowerCase()) : true) &&
      (minAnio ? v.anio >= Number(minAnio) : true) &&
      (maxPrecio ? v.precio <= Number(maxPrecio) : true)
    );
  }, [state.inventory, fMarca, minAnio, maxPrecio]);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Inventario</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <input className="border p-2 rounded" placeholder="Marca" value={fMarca} onChange={e => setFMarca(e.target.value)} />
        <input className="border p-2 rounded" type="number" placeholder="Año mínimo" value={minAnio} onChange={e => setMinAnio(e.target.value)} />
        <input className="border p-2 rounded" type="number" placeholder="Precio máximo" value={maxPrecio} onChange={e => setMaxPrecio(e.target.value)} />
      </div>

      <div className="overflow-auto border rounded">
        <table className="min-w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-2">Marca</th>
              <th className="p-2">Modelo</th>
              <th className="p-2">Año</th>
              <th className="p-2">Precio</th>
              <th className="p-2">Acción</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map(v => (
              <tr key={v.id} className="border-t">
                <td className="p-2">{v.marca}</td>
                <td className="p-2">{v.modelo}</td>
                <td className="p-2">{v.anio}</td>
                <td className="p-2">${v.precio.toLocaleString('es-CL')}</td>
                <td className="p-2">
                  <Link to={`/vehiculos/${v.id}`} className="text-neonblue underline">Ver detalle</Link>
                </td>
              </tr>
            ))}
            {filtrados.length === 0 && (
              <tr><td className="p-2" colSpan="5">Sin resultados con esos filtros.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
