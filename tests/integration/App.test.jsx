import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { ApolloProvider } from '@apollo/client/react'
import { apolloClient } from '../../src/graphql/apolloClient.js'
import App from '../../src/App.jsx'

describe('Navegación de Viajes Shiro', () => {
  function renderizarAplicacion(ruta = '/') {
    return render(
      <ApolloProvider client={apolloClient}>
        <MemoryRouter initialEntries={[ruta]}>
          <App />
        </MemoryRouter>
      </ApolloProvider>
    )
  }

  test('muestra la página de inicio y la navegación principal', () => {
    renderizarAplicacion()

    expect(
      screen.getByRole('heading', {
        name: /El mundo está lleno/i
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('navigation', {
        name: 'Navegación principal'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Inicio' })
    ).toHaveClass('activo')

    expect(
      screen.getByRole('link', { name: 'Destinos' })
    ).not.toHaveClass('activo')

    expect(
      screen.getByRole('contentinfo')
    ).toBeInTheDocument()
  })

  test('permite navegar desde Inicio hasta Destinos', async () => {
    const usuario = userEvent.setup()

    renderizarAplicacion()

    await usuario.click(
      screen.getByRole('link', {
        name: 'Explorar destinos'
      })
    )

    expect(
      await screen.findByRole(
        'heading',
        { name: 'Tokio' },
        { timeout: 3000 }
      )
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Destinos' })
    ).toHaveClass('activo')

    expect(
      screen.getByRole('link', { name: 'Inicio' })
    ).not.toHaveClass('activo')
  })

  test('muestra la página 404 y permite regresar al inicio', async () => {
    const usuario = userEvent.setup()

    renderizarAplicacion('/ruta-inexistente')

    expect(
      screen.getByText('404')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Te has desviado de la ruta'
      })
    ).toBeInTheDocument()

    await usuario.click(
      screen.getByRole('link', {
        name: 'Volver al inicio'
      })
    )

    expect(
      screen.getByRole('heading', {
        name: /El mundo está lleno/i
      })
    ).toBeInTheDocument()

    expect(
      screen.queryByText('404')
    ).not.toBeInTheDocument()
  })
})