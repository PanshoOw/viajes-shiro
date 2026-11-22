import { Link } from 'react-router'

function PaginaNoEncontrada() {
  return (
    <section className="pagina pagina--centrada">
      <span className="error-codigo">404</span>

      <h1>Te has desviado de la ruta</h1>

      <p>
        Parece que este destino no existe en nuestro mapa.
      </p>

      <Link to="/" className="boton boton--principal">
        Volver al inicio
      </Link>
    </section>
  )
}

export default PaginaNoEncontrada