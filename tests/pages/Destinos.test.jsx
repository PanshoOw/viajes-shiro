import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { http, HttpResponse } from 'msw/http'
import { server } from '../../src/mocks/server.js'
import Destinos from '../../src/pages/Destinos.jsx'

describe('Página Destinos', () => {
  const destinoPrueba = {
    id: 'madrid',
    nombre: 'Madrid',
    pais: 'España',
    descripcion: 'Descubre la ciudad de Madrid.',
    actividades: ['Visitar museos']
  }

  function renderizarPagina(ruta = '/destinos') {
    return render(
      <MemoryRouter initialEntries={[ruta]}>
        <Destinos />
      </MemoryRouter>
    )
  }

  test('muestra el estado de carga y permite actualizar los destinos', async () => {
    const usuario = userEvent.setup()

    renderizarPagina()

    expect(
      screen.getByText(
        'Estamos buscando los mejores destinos para ti...'
      )
    ).toBeInTheDocument()

    expect(
      await screen.findByText(
        '6 destinos disponibles',
        {},
        { timeout: 3000 }
      )
    ).toBeInTheDocument()

    expect(screen.getAllByRole('article')).toHaveLength(6)

    expect(
      screen.getByRole('heading', { name: 'Tokio' })
    ).toBeInTheDocument()

    server.use(
      http.get('*/api/destinos', () => {
        return HttpResponse.json({
          destinos: [destinoPrueba]
        })
      })
    )

    await usuario.click(
      screen.getByRole('button', {
        name: 'Actualizar destinos'
      })
    )

    expect(
      await screen.findByText('1 destinos disponibles')
    ).toBeInTheDocument()

    expect(screen.getAllByRole('article')).toHaveLength(1)

    expect(
      screen.queryByRole('heading', { name: 'Tokio' })
    ).not.toBeInTheDocument()
  })

  test.each([
    [
      '500',
      'El servidor presenta un problema temporal.'
    ],
    [
      'json-invalido',
      'El servidor devolvió información JSON inválida.'
    ],
    [
      'red',
      'No fue posible conectar con el servicio de destinos.'
    ]
  ])('muestra correctamente el error %s', async (simulacion, mensaje) => {
    renderizarPagina(`/destinos?simular=${simulacion}`)

    const alerta = await screen.findByRole(
      'alert',
      {},
      { timeout: 3000 }
    )

    expect(alerta).toHaveTextContent(mensaje)

    expect(
      screen.getByRole('button', { name: 'Reintentar' })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Volver al inicio' })
    ).toHaveAttribute('href', '/')
  })

  test('permite recuperar una consulta mediante Reintentar', async () => {
    const usuario = userEvent.setup()

    renderizarPagina('/destinos?simular=500')

    expect(
      await screen.findByRole(
        'alert',
        {},
        { timeout: 3000 }
      )
    ).toBeInTheDocument()

    server.use(
      http.get('*/api/destinos', () => {
        return HttpResponse.json({
          destinos: [destinoPrueba]
        })
      })
    )

    await usuario.click(
      screen.getByRole('button', { name: 'Reintentar' })
    )

    expect(
      await screen.findByRole('heading', { name: 'Madrid' })
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('alert')
    ).not.toBeInTheDocument()
  })

  test('muestra un mensaje cuando no existen destinos disponibles', async () => {
    server.use(
      http.get('*/api/destinos', () => {
        return HttpResponse.json({
          destinos: []
        })
      })
    )

    renderizarPagina('/destinos?simular=500')

    expect(
      await screen.findByRole('heading', {
        name: 'No hay destinos disponibles'
      })
    ).toBeInTheDocument()

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0)
  })
})