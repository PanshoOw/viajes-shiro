import { formatoPrecio } from '../utils/formatoPrecio.js'

function HotelTarjeta({ hotel }) {
  return (
    <article className="opcion-tarjeta">
      <div className="opcion-tarjeta__superior">
        <h3>{hotel.nombre}</h3>

        <span
          className={
            hotel.disponible
              ? 'disponibilidad disponibilidad--si'
              : 'disponibilidad disponibilidad--no'
          }
        >
          {hotel.disponible ? 'Disponible' : 'No disponible'}
        </span>
      </div>

      <p>
        <strong>Entrada:</strong> {hotel.fechaEntrada}
      </p>

      <p>
        <strong>Salida:</strong> {hotel.fechaSalida}
      </p>

      <div className="opcion-tarjeta__precio">
        <span>Precio por noche</span>

        <strong>
          {formatoPrecio.format(hotel.precioNocheCLP)}
        </strong>
      </div>
    </article>
  )
}

export default HotelTarjeta