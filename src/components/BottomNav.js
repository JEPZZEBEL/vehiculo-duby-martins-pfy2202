import { NavLink } from 'react-router-dom';

export default function BottomNav() {
  const cls = "flex-1 text-center py-2";
  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t bg-white sm:hidden">
      <div className="flex">
        <NavLink className={cls} to="/">Inicio</NavLink>
        <NavLink className={cls} to="/listar">Listar</NavLink>
        <NavLink className={cls} to="/ingresar">Ingresar</NavLink>
        <NavLink className={cls} to="/posible-compra">Compras</NavLink>
      </div>
    </nav>
  );
}
