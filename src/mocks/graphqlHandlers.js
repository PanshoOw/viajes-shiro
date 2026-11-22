import { graphql } from 'msw/graphql'
import { HttpResponse } from 'msw/http'
import { delay } from 'msw/utils/delay'
import { obtenerOpcionesSimuladas } from './datosViajes.js'

const apiGraphQL = graphql.link('*/graphql')

export const graphqlHandlers = [
  apiGraphQL.query('ObtenerOpcionesViaje', async ({ variables }) => {
    const { destinoId } = variables

    await delay(900)

    if (destinoId === 'error-graphql') {
      return HttpResponse.json({
        errors: [
          {
            message: 'Error simulado al consultar las opciones de viaje.'
          }
        ]
      })
    }

    const opcionesViaje = obtenerOpcionesSimuladas(destinoId)

    return HttpResponse.json({
      data: {
        opcionesViaje
      }
    })
  })
]