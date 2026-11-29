import { describe, expect, test } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import DestinoTarjeta from '../../src/components/DestinoTarjeta.jsx'

describe('DestinoTarjeta', () => {
  const destino = {
    id: 'madrid',
    nombre: 'Madrid',
    pais: 'España',
    descripcion: 'Descubre la cultura y gastronomía española.',
    actividades: [
      'Visitar el Museo del Prado',
      'Recorrer el Parque del Retiro',
      'Disfrutar la gastronomía local'
    ]
  }

  function renderizarDestino() {
    return render(
      <MemoryRouter>
        <DestinoTarjeta destino={destino} />
      </MemoryRouter>
    )
  }

  test('muestra el nombre, país y descripción del destino', () => {
    renderizarDestino()

    expect(
      screen.getByRole('heading', { name: 'Madrid' })
    ).toBeInTheDocument()

    expect(screen.getByText('España')).toBeInTheDocument()
    expect(
      screen.getByText(destino.descripcion)
    ).toBeInTheDocument()
  })

  test('muestra todas las actividades populares', () => {
    renderizarDestino()

    expect(screen.getAllByRole('listitem')).toHaveLength(3)

    destino.actividades.forEach((actividad) => {
      expect(screen.getByText(actividad)).toBeInTheDocument()
    })
  })

  test('genera correctamente el enlace al detalle del destino', () => {
    renderizarDestino()

    const enlace = screen.getByRole('link', {
      name: 'Consultar vuelos y hoteles'
    })

    expect(enlace).toBeInTheDocument()
    expect(enlace).toHaveAttribute('href', '/destinos/madrid')
  })
})