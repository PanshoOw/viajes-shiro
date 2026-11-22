import { NavLink } from 'react-router'

function BarraNavegacion() {
  return (
    <nav className="navegacion" aria-label="Navegación principal">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? 'navegacion__enlace activo' : 'navegacion__enlace'
        }
      >
        Inicio
      </NavLink>

      <NavLink
        to="/destinos"
        className={({ isActive }) =>
          isActive ? 'navegacion__enlace activo' : 'navegacion__enlace'
        }
      >
        Destinos
      </NavLink>
    </nav>
  )
}

export default BarraNavegacion