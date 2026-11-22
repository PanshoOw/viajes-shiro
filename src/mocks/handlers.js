import { http, HttpResponse } from 'msw/http'
import { delay } from 'msw/utils/delay'

const destinos = [
  {
    id: 'tokio',
    nombre: 'Tokio',
    pais: 'Japón',
    descripcion: 'Una ciudad donde la tradición japonesa convive con la tecnología y la modernidad.',
    actividades: [
      'Visitar templos',
      'Explorar Akihabara',
      'Disfrutar la gastronomía japonesa'
    ]
  },
  {
    id: 'madrid',
    nombre: 'Madrid',
    pais: 'España',
    descripcion: 'Una capital llena de historia, arte, gastronomía y espacios culturales.',
    actividades: [
      'Visitar el Museo del Prado',
      'Recorrer el Parque del Retiro',
      'Conocer el Palacio Real'
    ]
  },
  {
    id: 'roma',
    nombre: 'Roma',
    pais: 'Italia',
    descripcion: 'Una ciudad histórica que reúne monumentos extraordinarios y una reconocida tradición gastronómica.',
    actividades: [
      'Conocer el Coliseo',
      'Visitar el Foro Romano',
      'Recorrer el centro histórico'
    ]
  },
  {
    id: 'nueva-york',
    nombre: 'Nueva York',
    pais: 'Estados Unidos',
    descripcion: 'Una metrópolis vibrante con espectáculos, museos y lugares emblemáticos.',
    actividades: [
      'Visitar Central Park',
      'Conocer Times Square',
      'Explorar sus museos'
    ]
  },
  {
    id: 'rio-de-janeiro',
    nombre: 'Río de Janeiro',
    pais: 'Brasil',
    descripcion: 'Un destino que combina playas, paisajes naturales y una cultura llena de energía.',
    actividades: [
      'Visitar el Cristo Redentor',
      'Disfrutar Copacabana',
      'Conocer el Pan de Azúcar'
    ]
  },
  {
    id: 'santiago',
    nombre: 'Santiago',
    pais: 'Chile',
    descripcion: 'Una ciudad rodeada por la cordillera de los Andes, con cultura, gastronomía y naturaleza.',
    actividades: [
      'Visitar el Cerro San Cristóbal',
      'Recorrer el centro histórico',
      'Explorar el Cajón del Maipo'
    ]
  }
]

export const handlers = [
  http.get('*/api/destinos', async ({ request }) => {
    const url = new URL(request.url)
    const simulacion = url.searchParams.get('simular')

    await delay(1000)

    if (simulacion === '500') {
      return HttpResponse.json(
        { mensaje: 'Error interno del servidor.' },
        { status: 500 }
      )
    }

    if (simulacion === 'json-invalido') {
      return HttpResponse.text(
        '{ destinos: [',
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )
    }

    if (simulacion === 'red') {
      return HttpResponse.error()
    }

    return HttpResponse.json({ destinos })
  })
]