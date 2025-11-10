import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="text-center py-10">
      <h2 className="text-4xl font-extrabold mb-4">
        Bienvenido a <span className="text-neonred drop-shadow">Automotora</span>{" "}
        <span className="text-neonblue drop-shadow">Martins</span>
      </h2>
      <p className="text-lg max-w-2xl mx-auto text-gray-700">
        Explora nuestro inventario, filtra por marca, año o precio y guarda tus favoritos como <em className="text-neonred font-semibold">posibles compras</em>.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/listar" className="px-6 py-3 rounded text-white bg-gradient-to-r from-neonred to-neonblue shadow-lg hover:opacity-90 transition">
          Ver Inventario
        </Link>
        <Link to="/ingresar" className="px-6 py-3 rounded border border-neonred text-neonred hover:bg-neonred hover:text-white transition">
          Ingresar Vehículo
        </Link>
      </div>
    </section>
  );
}
