import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { graphql } from 'msw/graphql'
import { HttpResponse } from 'msw/http'
import { server } from '../../src/mocks/server.js'
import { construirUrlApi } from '../../src/utils/urlApi.js'
import DetalleDestino from '../../src/pages/DetalleDestino.jsx'

describe('Página DetalleDestino', () => {
  function renderizarPagina(id = 'tokio') {
    const cliente = new ApolloClient({
      link: new HttpLink({
        uri: construirUrlApi('graphql')
      }),
      cache: new InMemoryCache()
    })

    return render(
      <ApolloProvider client={cliente}>
        <MemoryRouter initialEntries={[`/destinos/${id}`]}>
          <Routes>
            <Route
              path="/destinos/:id"
              element={<DetalleDestino />}
            />
          </Routes>
        </MemoryRouter>
      </ApolloProvider>
    )
  }

  test('muestra el estado de carga y las opciones de viaje', async () => {
    renderizarPagina()

    expect(
      screen.getByText(
        'Consultando vuelos y hoteles disponibles...'
      )
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', {
        name: 'Actualizando...'
      })
    ).toBeDisabled()

    expect(
      await screen.findByRole(
        'heading',
        { name: 'Vuelos disponibles' },
        { timeout: 3000 }
      )
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Hoteles disponibles'
      })
    ).toBeInTheDocument()

    expect(
      screen.getAllByText('Precio del vuelo')
    ).toHaveLength(2)

    expect(
      screen.getAllByText('Precio por noche')
    ).toHaveLength(2)

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(4)

    expect(
      screen.getByRole('button', {
        name: 'Actualizar disponibilidad'
      })
    ).toBeEnabled()
  })

  test('muestra un mensaje cuando ocurre un error GraphQL', async () => {
    renderizarPagina('error-graphql')

    const alerta = await screen.findByRole(
      'alert',
      {},
      { timeout: 3000 }
    )

    expect(alerta).toHaveTextContent(
      'No pudimos consultar las opciones de viaje'
    )

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0)
  })

  test('informa cuando el destino solicitado no existe', async () => {
    renderizarPagina('paris')

    expect(
      await screen.findByRole(
        'heading',
        { name: 'Destino no encontrado' },
        { timeout: 3000 }
      )
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', {
        name: 'Explorar otros destinos'
      })
    ).toHaveAttribute('href', '/destinos')

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0)
  })

  test('actualiza la disponibilidad y muestra resultados vacíos', async () => {
    const usuario = userEvent.setup()

    renderizarPagina()

    expect(
      await screen.findAllByRole(
        'article',
        {},
        { timeout: 3000 }
      )
    ).toHaveLength(4)

    let solicitudes = 0

    server.use(
      graphql.link('*/graphql').query(
        'ObtenerOpcionesViaje',
        () => {
          solicitudes += 1

          return HttpResponse.json({
            data: {
              opcionesViaje: {
                __typename: 'OpcionesViaje',
                vuelos: [],
                hoteles: []
              }
            }
          })
        }
      )
    )

    await usuario.click(
      screen.getByRole('button', {
        name: 'Actualizar disponibilidad'
      })
    )

    expect(
      await screen.findByText(
        'No encontramos vuelos para este destino.'
      )
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'No encontramos hoteles para este destino.'
      )
    ).toBeInTheDocument()

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0)

    expect(solicitudes).toBe(1)

    expect(
      screen.getByRole('button', {
        name: 'Actualizar disponibilidad'
      })
    ).toBeEnabled()
  })
})