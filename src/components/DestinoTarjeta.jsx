import { Link } from 'react-router'

function DestinoTarjeta({ destino }) {
  return (
    <article className="destino-tarjeta">
      <div className="destino-tarjeta__encabezado">
        <span className="destino-tarjeta__pais">
          {destino.pais}
        </span>

        <h2>{destino.nombre}</h2>
      </div>

      <div className="destino-tarjeta__contenido">
        <p>{destino.descripcion}</p>

        <h3>Actividades populares</h3>

        <ul>
          {destino.actividades.map((actividad) => (
            <li key={actividad}>
              {actividad}
            </li>
          ))}
        </ul>

        <Link
          to={`/destinos/${destino.id}`}
          className="destino-tarjeta__enlace"
        >
          <span>Consultar vuelos y hoteles</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}

export default DestinoTarjeta