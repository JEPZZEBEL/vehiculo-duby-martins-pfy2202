import { useState } from 'react';
import { useVehicles } from '../state/VehiclesContext';

export default function Ingresar() {
  const { addVehicle } = useVehicles();
  const [form, setForm] = useState({ marca: '', modelo: '', precio: '', anio: '', descripcion: '' });

  const onSubmit = e => {
    e.preventDefault();
    const precio = Number(form.precio);
    const anio = Number(form.anio);
    if (!form.marca || !form.modelo || !precio || !anio) {
      alert('Completa marca, modelo, precio y año');
      return;
    }
    addVehicle({ ...form, precio, anio });
    setForm({ marca: '', modelo: '', precio: '', anio: '', descripcion: '' });
    alert('Vehículo agregado');
  };

  return (
    <section className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Ingresar vehículo</h2>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="border p-2 rounded w-full" placeholder="Marca" value={form.marca} onChange={e => setForm({ ...form, marca: e.target.value })} />
        <input className="border p-2 rounded w-full" placeholder="Modelo" value={form.modelo} onChange={e => setForm({ ...form, modelo: e.target.value })} />
        <div className="grid grid-cols-2 gap-3">
          <input className="border p-2 rounded" type="number" placeholder="Precio" value={form.precio} onChange={e => setForm({ ...form, precio: e.target.value })} />
          <input className="border p-2 rounded" type="number" placeholder="Año" value={form.anio} onChange={e => setForm({ ...form, anio: e.target.value })} />
        </div>
        <textarea className="border p-2 rounded w-full" rows="3" placeholder="Descripción" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} />
        <button className="px-5 py-2 rounded text-white bg-gradient-to-r from-neonred to-neonblue shadow-neonred">Guardar</button>
      </form>
    </section>
  );
}
