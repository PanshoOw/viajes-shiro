import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import HotelTarjeta from '../../src/components/HotelTarjeta.jsx'

describe('HotelTarjeta', () => {
  const hotel = {
    id: 'hotel-1',
    nombre: 'Shiro Hotel Madrid',
    fechaEntrada: '2027-03-10',
    fechaSalida: '2027-03-17',
    precioNocheCLP: 95000,
    disponible: true
  }

  test('muestra correctamente la información del hotel', () => {
    render(<HotelTarjeta hotel={hotel} />)

    expect(
      screen.getByRole('heading', {
        name: 'Shiro Hotel Madrid'
      })
    ).toBeInTheDocument()

    expect(screen.getByText('2027-03-10')).toBeInTheDocument()
    expect(screen.getByText('2027-03-17')).toBeInTheDocument()
    expect(screen.getByText('$95.000')).toBeInTheDocument()
    expect(screen.getByText('Precio por noche')).toBeInTheDocument()
  })

  test('muestra el estado disponible', () => {
    render(<HotelTarjeta hotel={hotel} />)

    const disponibilidad = screen.getByText('Disponible')

    expect(disponibilidad).toBeInTheDocument()
    expect(disponibilidad).toHaveClass('disponibilidad--si')
  })

  test('muestra el estado no disponible', () => {
    render(
      <HotelTarjeta
        hotel={{ ...hotel, disponible: false }}
      />
    )

    const disponibilidad = screen.getByText('No disponible')

    expect(disponibilidad).toBeInTheDocument()
    expect(disponibilidad).toHaveClass('disponibilidad--no')
  })
})