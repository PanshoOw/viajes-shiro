const destinos = {
  tokio: {
    ciudad: 'Tokio',
    aerolineas: ['LATAM Airlines', 'Japan Airlines'],
    hoteles: ['Hotel Sakura', 'Tokyo Central Hotel'],
    precioVuelo: 1350000,
    precioHotel: 125000
  },
  madrid: {
    ciudad: 'Madrid',
    aerolineas: ['Iberia', 'LATAM Airlines'],
    hoteles: ['Hotel Gran Vía', 'Madrid Plaza Hotel'],
    precioVuelo: 980000,
    precioHotel: 95000
  },
  roma: {
    ciudad: 'Roma',
    aerolineas: ['ITA Airways', 'Air France'],
    hoteles: ['Roma Imperial', 'Hotel Coliseo'],
    precioVuelo: 1120000,
    precioHotel: 110000
  },
  'nueva-york': {
    ciudad: 'Nueva York',
    aerolineas: ['American Airlines', 'Delta Air Lines'],
    hoteles: ['Manhattan Central', 'New York Skyline'],
    precioVuelo: 850000,
    precioHotel: 175000
  },
  'rio-de-janeiro': {
    ciudad: 'Río de Janeiro',
    aerolineas: ['LATAM Airlines', 'Sky Airline'],
    hoteles: ['Copacabana Palace View', 'Rio Beach Hotel'],
    precioVuelo: 320000,
    precioHotel: 85000
  },
  santiago: {
    ciudad: 'Santiago',
    aerolineas: ['LATAM Airlines', 'Sky Airline'],
    hoteles: ['Hotel Cordillera', 'Santiago Plaza'],
    precioVuelo: 95000,
    precioHotel: 75000
  }
}

export function obtenerOpcionesSimuladas(destinoId) {
  const destino = destinos[destinoId]

  if (!destino) {
    return null
  }

  const origen = destinoId === 'santiago'
    ? 'Concepción'
    : 'Santiago'

  const vuelos = destino.aerolineas.map((aerolinea, indice) => ({
    __typename: 'Vuelo',
    id: `${destinoId}-vuelo-${indice + 1}`,
    aerolinea,
    origen,
    destino: destino.ciudad,
    fechaSalida: `2027-03-${10 + indice}`,
    precioCLP: destino.precioVuelo + indice * 85000,
    disponible: indice === 0
  }))

  const hoteles = destino.hoteles.map((nombre, indice) => ({
    __typename: 'Hotel',
    id: `${destinoId}-hotel-${indice + 1}`,
    nombre,
    fechaEntrada: '2027-03-10',
    fechaSalida: '2027-03-17',
    precioNocheCLP: destino.precioHotel + indice * 25000,
    disponible: indice === 0
  }))

  return {
    __typename: 'OpcionesViaje',
    vuelos,
    hoteles
  }
}