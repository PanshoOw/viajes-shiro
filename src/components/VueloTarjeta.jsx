import { formatoPrecio } from '../utils/formatoPrecio.js'

function VueloTarjeta({ vuelo }) {
  return (
    <article className="opcion-tarjeta">
      <div className="opcion-tarjeta__superior">
        <h3>{vuelo.aerolinea}</h3>

        <span
          className={
            vuelo.disponible
              ? 'disponibilidad disponibilidad--si'
              : 'disponibilidad disponibilidad--no'
          }
        >
          {vuelo.disponible ? 'Disponible' : 'No disponible'}
        </span>
      </div>

      <p>
        <strong>Origen:</strong> {vuelo.origen}
      </p>

      <p>
        <strong>Destino:</strong> {vuelo.destino}
      </p>

      <p>
        <strong>Fecha de salida:</strong> {vuelo.fechaSalida}
      </p>

      <div className="opcion-tarjeta__precio">
        <span>Precio del vuelo</span>

        <strong>
          {formatoPrecio.format(vuelo.precioCLP)}
        </strong>
      </div>
    </article>
  )
}

export default VueloTarjeta