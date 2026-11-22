import { Link } from 'react-router'

function Inicio() {
  return (
    <section className="hero">
      <div className="hero__contenido">
        <span className="hero__etiqueta">
          TU PRÓXIMA AVENTURA COMIENZA AQUÍ
        </span>

        <h1>
          El mundo está lleno
          <span>de historias por vivir.</span>
        </h1>

        <p className="hero__descripcion">
          Explora destinos extraordinarios, descubre nuevas culturas
          y encuentra las mejores opciones para planificar tu viaje.
        </p>

        <p className="hero__descripcion">
          En Viajes Shiro creemos que cada destino es una
          oportunidad para crear recuerdos inolvidables.
        </p>

        <Link to="/destinos" className="boton boton--principal">
          <span>Explorar destinos</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="postal" aria-hidden="true">
        <div className="postal__sol" />

        <div className="postal__paisaje">
          <div className="postal__montana postal__montana--fondo" />
          <div className="postal__montana postal__montana--frente" />
        </div>

        <div className="postal__tarjeta">
          <span className="postal__etiqueta">
            VIAJES SHIRO
          </span>

          <strong>Tu próximo destino</strong>

          <span className="postal__mensaje">
            Está esperando por ti
          </span>

          <span className="postal__simbolo">✈</span>
        </div>
      </div>
    </section>
  )
}

export default Inicio