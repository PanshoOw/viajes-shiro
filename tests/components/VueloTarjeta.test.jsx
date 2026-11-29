import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import VueloTarjeta from '../../src/components/VueloTarjeta.jsx'

describe('VueloTarjeta', () => {
  const vuelo = {
    id: 'vuelo-1',
    aerolinea: 'Shiro Airlines',
    origen: 'Santiago',
    destino: 'Madrid',
    fechaSalida: '2027-03-10',
    precioCLP: 850000,
    disponible: true
  }

  test('muestra correctamente la información del vuelo', () => {
    render(<VueloTarjeta vuelo={vuelo} />)

    expect(
      screen.getByRole('heading', {
        name: 'Shiro Airlines'
      })
    ).toBeInTheDocument()

    expect(screen.getByText('Santiago')).toBeInTheDocument()
    expect(screen.getByText('Madrid')).toBeInTheDocument()
    expect(screen.getByText('2027-03-10')).toBeInTheDocument()
    expect(screen.getByText('$850.000')).toBeInTheDocument()
  })

  test('muestra el estado disponible', () => {
    render(<VueloTarjeta vuelo={vuelo} />)

    const disponibilidad = screen.getByText('Disponible')

    expect(disponibilidad).toBeInTheDocument()
    expect(disponibilidad).toHaveClass('disponibilidad--si')
  })

  test('muestra el estado no disponible', () => {
    render(
      <VueloTarjeta
        vuelo={{ ...vuelo, disponible: false }}
      />
    )

    const disponibilidad = screen.getByText('No disponible')

    expect(disponibilidad).toBeInTheDocument()
    expect(disponibilidad).toHaveClass('disponibilidad--no')
  })
})