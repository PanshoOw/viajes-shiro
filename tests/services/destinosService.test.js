import { describe, expect, test } from '@jest/globals'
import { http, HttpResponse } from 'msw/http'
import { server } from '../../src/mocks/server.js'
import { obtenerDestinos } from '../../src/services/destinosService.js'

describe('destinosService', () => {
  const destinoPrueba = {
    id: 'madrid',
    nombre: 'Madrid',
    pais: 'España',
    descripcion: 'Descubre Madrid.',
    actividades: ['Visitar museos']
  }

  test('obtiene correctamente los destinos turísticos', async () => {
    const destinos = await obtenerDestinos({
      actualizar: true
    })

    expect(destinos).toHaveLength(6)

    expect(destinos).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: 'tokio',
          nombre: 'Tokio',
          pais: 'Japón'
        })
      ])
    )
  })

  test('gestiona correctamente un error HTTP 500', async () => {
    await expect(
      obtenerDestinos({ simulacion: '500' })
    ).rejects.toThrow(
      'El servidor presenta un problema temporal.'
    )
  })

  test('detecta una respuesta JSON inválida', async () => {
    await expect(
      obtenerDestinos({ simulacion: 'json-invalido' })
    ).rejects.toThrow(
      'El servidor devolvió información JSON inválida.'
    )
  })

  test('gestiona correctamente un error de conexión', async () => {
    await expect(
      obtenerDestinos({ simulacion: 'red' })
    ).rejects.toThrow(
      'No fue posible conectar con el servicio de destinos.'
    )
  })

  test('rechaza una estructura de datos incorrecta', async () => {
    server.use(
      http.get('*/api/destinos', () => {
        return HttpResponse.json({
          destinos: [
            {
              id: 123,
              nombre: null
            }
          ]
        })
      })
    )

    await expect(
      obtenerDestinos({ actualizar: true })
    ).rejects.toThrow(
      'La información de los destinos tiene un formato incorrecto.'
    )
  })

  test('gestiona otros códigos de error HTTP', async () => {
    server.use(
      http.get('*/api/destinos', () => {
        return HttpResponse.json(
          { mensaje: 'Servicio no disponible' },
          { status: 503 }
        )
      })
    )

    await expect(
      obtenerDestinos({ actualizar: true })
    ).rejects.toThrow(
      'No fue posible obtener los destinos. Código HTTP: 503'
    )
  })

  test('reutiliza los destinos almacenados en la caché', async () => {
    let solicitudes = 0

    server.use(
      http.get('*/api/destinos', () => {
        solicitudes += 1

        return HttpResponse.json({
          destinos: [destinoPrueba]
        })
      })
    )

    const primeraConsulta = await obtenerDestinos({
      actualizar: true
    })

    const segundaConsulta = await obtenerDestinos()

    expect(primeraConsulta).toEqual(segundaConsulta)
    expect(solicitudes).toBe(1)
  })

  test('realiza una nueva solicitud al forzar la actualización', async () => {
    let solicitudes = 0

    server.use(
      http.get('*/api/destinos', () => {
        solicitudes += 1

        return HttpResponse.json({
          destinos: [destinoPrueba]
        })
      })
    )

    await obtenerDestinos({ actualizar: true })
    await obtenerDestinos({ actualizar: true })

    expect(solicitudes).toBe(2)
  })
})