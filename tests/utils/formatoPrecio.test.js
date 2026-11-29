import { describe, expect, test } from '@jest/globals'
import { formatoPrecio } from '../../src/utils/formatoPrecio.js'

describe('formatoPrecio', () => {
  test('formatea correctamente un precio en pesos chilenos', () => {
    expect(formatoPrecio.format(850000)).toBe('$850.000')
  })

  test('formatea correctamente un precio igual a cero', () => {
    expect(formatoPrecio.format(0)).toBe('$0')
  })

  test('formatea correctamente un precio superior al millón', () => {
    expect(formatoPrecio.format(1500000)).toBe('$1.500.000')
  })

  test('redondea los precios sin mostrar decimales', () => {
    expect(formatoPrecio.format(12500.75)).toBe('$12.501')
  })
})