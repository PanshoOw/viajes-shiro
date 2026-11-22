import { gql } from '@apollo/client'

export const OBTENER_OPCIONES_VIAJE = gql`
  query ObtenerOpcionesViaje($destinoId: ID!) {
    opcionesViaje(destinoId: $destinoId) {
      vuelos {
        id
        aerolinea
        origen
        destino
        fechaSalida
        precioCLP
        disponible
      }
      hoteles {
        id
        nombre
        fechaEntrada
        fechaSalida
        precioNocheCLP
        disponible
      }
    }
  }
`