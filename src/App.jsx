import { Link, Route, Routes } from 'react-router'
import BarraNavegacion from './components/BarraNavegacion.jsx'
import Inicio from './pages/Inicio.jsx'
import Destinos from './pages/Destinos.jsx'
import DetalleDestino from './pages/DetalleDestino.jsx'
import PaginaNoEncontrada from './pages/PaginaNoEncontrada.jsx'
import './App.css'

function App() {
  return (
    <div className="aplicacion">
      <header className="encabezado">
        <div className="contenedor encabezado__contenido">
          <Link to="/" className="marca">
            <span className="marca__simbolo" aria-hidden="true">
              VS
            </span>

            <span className="marca__contenido">
              <strong>Viajes Shiro</strong>
              <small>Descubre tu próximo destino</small>
            </span>
          </Link>

          <BarraNavegacion />
        </div>
      </header>

      <main id="contenido" className="contenido-principal">
        <div className="contenedor">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/destinos" element={<Destinos />} />
            <Route path="/destinos/:id" element={<DetalleDestino />} />
            <Route path="*" element={<PaginaNoEncontrada />} />
          </Routes>
        </div>
      </main>

      <footer className="pie-pagina">
        <div className="contenedor pie-pagina__contenido">
          <span>Viajes Shiro</span>
          <span>Descubre el mundo, vive nuevas historias.</span>
        </div>
      </footer>
    </div>
  )
}

export default App