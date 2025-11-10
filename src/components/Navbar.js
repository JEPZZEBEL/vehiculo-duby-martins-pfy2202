import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const link = "px-3 py-2 rounded hover:bg-white/10 transition";
  return (
    <header className="bg-gradient-to-r from-[#ff003c] to-[#00b7ff] text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-2xl font-bold drop-shadow">Automotora Martins</h1>
        <nav className="hidden sm:flex gap-2">
          <NavLink to="/" className={link}>Inicio</NavLink>
          <NavLink to="/quienes-somos" className={link}>Quiénes somos</NavLink>
          <NavLink to="/contacto" className={link}>Contacto</NavLink>
          <NavLink to="/ingresar" className={link}>Ingresar</NavLink>
          <NavLink to="/listar" className={link}>Listar</NavLink>
          <NavLink to="/posible-compra" className={link}>Posible compra</NavLink>
        </nav>
      </div>
    </header>
  );
}
