import { useParams, Link } from 'react-router'
import { useQuery } from '@apollo/client/react'
import { OBTENER_OPCIONES_VIAJE } from '../graphql/consultas.js'

const formatoPrecio = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0
})

function DetalleDestino() {
  const { id } = useParams()

  const { data, loading, error, refetch } = useQuery(
    OBTENER_OPCIONES_VIAJE,
    {
      variables: {
        destinoId: id
      },
      notifyOnNetworkStatusChange: true
    }
  )

  const opciones = data?.opcionesViaje

  function actualizarOpciones() {
    void refetch().catch((fallo) => {
      console.error('No fue posible actualizar las opciones:', fallo)
    })
  }

  return (
    <section className="pagina">
      <div className="pagina__encabezado">
        <span className="pagina__etiqueta">
          PLANIFICA TU AVENTURA
        </span>

        <h1>Vuelos y hoteles disponibles</h1>

        <p>
          Explora las alternativas de viaje para tu destino
          y compara precios, fechas y disponibilidad.
        </p>

        <div className="detalle-acciones">
          <Link to="/destinos" className="detalle-volver">
            ← Volver a destinos
          </Link>

          <button
            type="button"
            className="boton boton--secundario"
            onClick={actualizarOpciones}
            disabled={loading}
          >
            {loading ? 'Actualizando...' : 'Actualizar disponibilidad'}
          </button>
        </div>
      </div>

      {loading && (
        <output className="destinos-cargando">
          Consultando vuelos y hoteles disponibles...
        </output>
      )}

      {error && !loading && (
        <div className="destinos-error" role="alert">
          <h2>No pudimos consultar las opciones de viaje</h2>

          <p>
            Ocurrió un problema al obtener los vuelos y hoteles.
            Intenta nuevamente más tarde.
          </p>
        </div>
      )}

      {!loading && !error && !opciones && (
        <div className="estado-informativo">
          <h2>Destino no encontrado</h2>

          <p>
            No encontramos información de vuelos y hoteles
            para el destino solicitado.
          </p>

          <Link
            to="/destinos"
            className="boton boton--secundario"
          >
            Explorar otros destinos
          </Link>
        </div>
      )}

      {!loading && !error && opciones && (
        <div className="detalle-secciones">
          <section className="detalle-seccion">
            <div className="detalle-seccion__encabezado">
              <span className="detalle-seccion__icono" aria-hidden="true">
                ✈
              </span>

              <div>
                <h2>Vuelos disponibles</h2>

                <p>
                  Compara las alternativas para llegar a tu destino.
                </p>
              </div>
            </div>

            {opciones.vuelos.length === 0 && (
              <p>No encontramos vuelos para este destino.</p>
            )}

            <div className="opciones-cuadricula">
              {opciones.vuelos.map((vuelo) => (
                <article
                  key={vuelo.id}
                  className="opcion-tarjeta"
                >
                  <div className="opcion-tarjeta__superior">
                    <h3>{vuelo.aerolinea}</h3>

                    <span
                      className={
                        vuelo.disponible
                          ? 'disponibilidad disponibilidad--si'
                          : 'disponibilidad disponibilidad--no'
                      }
                    >
                      {vuelo.disponible
                        ? 'Disponible'
                        : 'No disponible'}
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
              ))}
            </div>
          </section>

          <section className="detalle-seccion">
            <div className="detalle-seccion__encabezado">
              <span className="detalle-seccion__icono" aria-hidden="true">
                ⌂
              </span>

              <div>
                <h2>Hoteles disponibles</h2>

                <p>
                  Encuentra un alojamiento para disfrutar tu estadía.
                </p>
              </div>
            </div>

            {opciones.hoteles.length === 0 && (
              <p>No encontramos hoteles para este destino.</p>
            )}

            <div className="opciones-cuadricula">
              {opciones.hoteles.map((hotel) => (
                <article
                  key={hotel.id}
                  className="opcion-tarjeta"
                >
                  <div className="opcion-tarjeta__superior">
                    <h3>{hotel.nombre}</h3>

                    <span
                      className={
                        hotel.disponible
                          ? 'disponibilidad disponibilidad--si'
                          : 'disponibilidad disponibilidad--no'
                      }
                    >
                      {hotel.disponible
                        ? 'Disponible'
                        : 'No disponible'}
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
              ))}
            </div>
          </section>
        </div>
      )}
    </section>
  )
}

export default DetalleDestino