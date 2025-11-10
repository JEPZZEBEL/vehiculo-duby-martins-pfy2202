import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';

import Home from './pages/Home';
import QuienesSomos from './pages/QuienesSomos';
import Contacto from './pages/Contacto';
import Ingresar from './pages/Ingresar';
import Listar from './pages/Listar';
import Detalle from './pages/Detalle';
import PosibleCompra from './pages/PosibleCompra';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pb-20 max-w-6xl mx-auto w-full px-4 pt-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/ingresar" element={<Ingresar />} />
          <Route path="/listar" element={<Listar />} />
          <Route path="/vehiculos/:id" element={<Detalle />} />
          <Route path="/posible-compra" element={<PosibleCompra />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}
