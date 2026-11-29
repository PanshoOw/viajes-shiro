import { construirUrlApi } from '../utils/urlApi.js'

const DURACION_CACHE = 60_000

const SIMULACIONES = new Set([
  '500',
  'json-invalido',
  'red'
])

let cacheDestinos = null

// Construir la URL de la API REST
function construirUrl(simulacion) {
  const ruta = construirUrlApi('api/destinos')

  return SIMULACIONES.has(simulacion)
    ? `${ruta}?simular=${simulacion}`
    : ruta
}

// Ejecutar la solicitud HTTP
async function solicitarDestinos(url, signal) {
  try {
    return await fetch(url, { signal })
  } catch (error) {
    if (signal?.aborted) {
      throw error
    }

    throw new Error(
      'No fue posible conectar con el servicio de destinos.',
      { cause: error }
    )
  }
}

// Comprobar el estado HTTP
function validarRespuestaHTTP(respuesta) {
  if (respuesta.ok) {
    return
  }

  if (respuesta.status === 500) {
    throw new Error(
      'El servidor presenta un problema temporal.'
    )
  }

  throw new Error(
    `No fue posible obtener los destinos. Código HTTP: ${respuesta.status}`
  )
}

// Procesar el contenido JSON
async function procesarJSON(respuesta, signal) {
  try {
    return await respuesta.json()
  } catch (error) {
    if (signal?.aborted) {
      throw error
    }

    if (error?.name === 'SyntaxError') {
      throw new Error(
        'El servidor devolvió información JSON inválida.',
        { cause: error }
      )
    }

    throw new Error(
      'No fue posible leer la respuesta del servidor.',
      { cause: error }
    )
  }
}

// Validar los atributos de cada destino
function esDestinoValido(destino) {
  return (
    destino !== null &&
    typeof destino === 'object' &&
    typeof destino.id === 'string' &&
    typeof destino.nombre === 'string' &&
    typeof destino.pais === 'string' &&
    typeof destino.descripcion === 'string' &&
    Array.isArray(destino.actividades) &&
    destino.actividades.every(
      (actividad) => typeof actividad === 'string'
    )
  )
}

// Validar la estructura general de los datos
function validarEstructura(datos) {
  return (
    Array.isArray(datos?.destinos) &&
    datos.destinos.every(esDestinoValido)
  )
}

// Servicio principal de destinos
export async function obtenerDestinos({
  signal,
  simulacion = null,
  actualizar = false
} = {}) {
  const esSimulacion = SIMULACIONES.has(simulacion)

  // Consultar la caché si los datos siguen vigentes
  if (
    !esSimulacion &&
    !actualizar &&
    cacheDestinos !== null &&
    Date.now() < cacheDestinos.expiraEn
  ) {
    return cacheDestinos.datos
  }

  // Solicitar los destinos
  const url = construirUrl(simulacion)
  const respuesta = await solicitarDestinos(url, signal)

  // Validar la respuesta HTTP
  validarRespuestaHTTP(respuesta)

  // Procesar los datos recibidos
  const datos = await procesarJSON(respuesta, signal)

  // Comprobar la estructura de los destinos
  if (!validarEstructura(datos)) {
    throw new Error(
      'La información de los destinos tiene un formato incorrecto.'
    )
  }

  // Actualizar la caché con respuestas correctas
  if (!esSimulacion && !signal?.aborted) {
    cacheDestinos = {
      datos: datos.destinos,
      expiraEn: Date.now() + DURACION_CACHE
    }
  }

  return datos.destinos
}