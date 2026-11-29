import { describe, expect, test } from '@jest/globals'
import { print } from 'graphql'
import { OBTENER_OPCIONES_VIAJE } from '../../src/graphql/consultas.js'

describe('Integración de MSW', () => {
  test('intercepta correctamente las solicitudes REST', async () => {
    const respuesta = await fetch('http://localhost/api/destinos')
    const datos = await respuesta.json()

    expect(respuesta.status).toBe(200)
    expect(datos.destinos).toHaveLength(6)

    expect(datos.destinos).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: 'tokio',
          nombre: 'Tokio',
          pais: 'Japón'
        })
      ])
    )
  })

  test('intercepta correctamente las solicitudes GraphQL', async () => {
    const respuesta = await fetch('http://localhost/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        query: print(OBTENER_OPCIONES_VIAJE),
        operationName: 'ObtenerOpcionesViaje',
        variables: {
          destinoId: 'tokio'
        }
      })
    })

    const resultado = await respuesta.json()

    expect(respuesta.status).toBe(200)
    expect(resultado.errors).toBeUndefined()
    expect(resultado.data.opcionesViaje.vuelos).toHaveLength(2)
    expect(resultado.data.opcionesViaje.hoteles).toHaveLength(2)
  })
})