import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { obtenerDestinos } from '../services/destinosService.js'

const MENSAJES_CONOCIDOS = new Set([
  'No fue posible conectar con el servicio de destinos.',
  'El servidor presenta un problema temporal.',
  'El servidor devolvió información JSON inválida.',
  'No fue posible leer la respuesta del servidor.',
  'La información de los destinos tiene un formato incorrecto.'
])

function Destinos() {
  const [parametros] = useSearchParams()
  const [intento, setIntento] = useState(0)

  const simulacion = parametros.get('simular')
  const claveConsulta = simulacion ?? 'normal'

  const [consulta, setConsulta] = useState({
    clave: '',
    intento: -1,
    estado: 'cargando',
    destinos: [],
    error: ''
  })

  const consultaActual = (
    consulta.clave === claveConsulta &&
    consulta.intento === intento
  )

  const cargando = !consultaActual || consulta.estado === 'cargando'
  const error = consultaActual ? consulta.error : ''
  const destinos = consultaActual ? consulta.destinos : []

  useEffect(() => {
    const controlador = new AbortController()

    async function cargarDestinos() {
      try {
        const datos = await obtenerDestinos({
          signal: controlador.signal,
          simulacion,
          actualizar: intento > 0
        })

        if (!controlador.signal.aborted) {
          setConsulta({
            clave: claveConsulta,
            intento,
            estado: 'exito',
            destinos: datos,
            error: ''
          })
        }
      } catch (error) {
        if (!controlador.signal.aborted) {
          const mensaje = error instanceof Error &&
            MENSAJES_CONOCIDOS.has(error.message)
            ? error.message
            : 'Ocurrió un problema inesperado al obtener los destinos.'

          setConsulta({
            clave: claveConsulta,
            intento,
            estado: 'error',
            destinos: [],
            error: mensaje
          })
        }
      }
    }

    void cargarDestinos()

    return () => controlador.abort()
  }, [simulacion, claveConsulta, intento])

  function actualizarDestinos() {
    setIntento((anterior) => anterior + 1)
  }

  return (
    <section className="pagina">
      <div className="pagina__encabezado">
        <span className="pagina__etiqueta">
          EXPLORA EL MUNDO
        </span>

        <h1>Nuestros destinos</h1>

        <p>
          Descubre lugares increíbles, conoce sus actividades
          más populares y encuentra tu próxima aventura.
        </p>
      </div>

      {cargando && (
        <output className="destinos-cargando">
          Estamos buscando los mejores destinos para ti...
        </output>
      )}

      {error && !cargando && (
        <div className="destinos-error" role="alert">
          <h2>No pudimos cargar los destinos</h2>

          <p>{error}</p>

          <div className="destinos-error__acciones">
            <button
              type="button"
              className="boton boton--principal"
              onClick={actualizarDestinos}
            >
              Reintentar
            </button>

            <Link to="/" className="boton boton--secundario">
              Volver al inicio
            </Link>
          </div>
        </div>
      )}

      {!cargando && !error && destinos.length === 0 && (
        <div className="estado-informativo">
          <h2>No hay destinos disponibles</h2>

          <p>
            Actualmente no encontramos destinos para mostrar.
          </p>
        </div>
      )}

      {!cargando && !error && destinos.length > 0 && (
        <>
          <div className="destinos-acciones">
            <p>
              {destinos.length} destinos disponibles
            </p>

            <button
              type="button"
              className="boton boton--secundario"
              onClick={actualizarDestinos}
            >
              Actualizar destinos
            </button>
          </div>

          <div className="destinos-cuadricula">
            {destinos.map((destino) => (
              <article
                key={destino.id}
                className="destino-tarjeta"
              >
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
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default Destinos