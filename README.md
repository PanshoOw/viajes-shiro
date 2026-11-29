# ✈️ Viajes Shiro

### Descubre el mundo, vive nuevas historias. 🐶

[![React](https://img.shields.io/badge/React-Frontend-149ECA)](https://react.dev/)
[![Jest](https://img.shields.io/badge/Jest-36%2F36%20pruebas-brightgreen)](https://jestjs.io/)
[![Coverage](https://img.shields.io/badge/Cobertura%20de%20l%C3%ADneas-95.56%25-brightgreen)](#resultados-de-cobertura)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Sitio%20web-222222)](https://panshoow.github.io/viajes-shiro/)

**Aplicación web:** https://panshoow.github.io/viajes-shiro/  
**Repositorio:** https://github.com/PanshoOw/viajes-shiro

Viajes Shiro es una agencia de viajes simulada desarrollada con React, Vite, React Router, Apollo Client y Mock Service Worker (MSW). El proyecto integra servicios REST y GraphQL e incorpora pruebas automatizadas con Jest y React Testing Library.

> Resultados de la validación local de la semana 6: 9 suites satisfactorias, 36 pruebas superadas, 95,56 % de cobertura de líneas y 0 errores o advertencias de ESLint. Las insignias representan estos resultados registrados; no son indicadores dinámicos de integración continua.

---

## 📖 Descripción del proyecto

La aplicación permite explorar destinos turísticos y consultar opciones de vuelos y alojamiento mediante una interfaz adaptable a diferentes dispositivos. Su propósito académico es demostrar la integración de un frontend React con distintos mecanismos de comunicación y verificar su comportamiento mediante pruebas reproducibles.

El proyecto corresponde a la segunda experiencia de aprendizaje de la asignatura **Desarrollo Frontend II (PFY2202)** de Duoc UC. Se desarrolla de manera incremental:

| Semana | Actividad | Alcance |
|---|---|---|
| 5 | Integrando nuestro frontend con backend | Integración REST y GraphQL, estados de interfaz, caché y publicación web. |
| 6 | Desarrollando y ejecutando pruebas unitarias | Refactorización, pruebas unitarias y de integración, cobertura y evidencias. |

## 📑 Contenido

- [Objetivos](#-objetivos)
- [Tecnologías utilizadas](#-tecnologías-utilizadas)
- [Funcionalidades principales](#-funcionalidades-principales)
- [Arquitectura de integración](#-arquitectura-de-integración)
- [Mejoras de modularidad](#-mejoras-de-modularidad--semana-6)
- [Navegación](#-navegación)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Instalación y ejecución](#-instalación-y-ejecución)
- [API REST](#-api-rest-simulada)
- [API GraphQL](#-api-graphql-simulada)
- [Pruebas funcionales manuales](#-pruebas-funcionales-manuales)
- [Pruebas automatizadas](#-pruebas-automatizadas--semana-6)
- [Resultados de cobertura](#resultados-de-cobertura)
- [Evidencias](#-evidencias-de-validación)
- [Calidad, diseño y accesibilidad](#-calidad-del-código)
- [Publicación](#-publicación-en-github-pages)
- [Compatibilidad entre navegadores](#-compatibilidad-entre-navegadores)
- [Alcance y limitaciones](#-alcance-y-limitaciones)
- [Información académica](#-información-académica)

---

## 🎯 Objetivos

### Objetivo general

Implementar una aplicación web React que consulte destinos, vuelos y hoteles a través de servicios REST y GraphQL simulados, con una arquitectura modular y una estrategia de pruebas automatizadas que permita verificar su funcionamiento y calidad.

### Objetivos específicos

- Organizar la interfaz mediante componentes reutilizables, páginas y servicios independientes.
- Gestionar rutas estáticas y dinámicas utilizando React Router.
- Consumir servicios REST mediante Fetch API y consultas GraphQL mediante Apollo Client.
- Simular el backend con MSW en desarrollo, producción y pruebas automatizadas.
- Administrar los estados de carga, disponibilidad, errores y recuperación.
- Validar las respuestas recibidas y optimizar las solicitudes mediante caché.
- Implementar pruebas unitarias con Jest y pruebas de comportamiento con React Testing Library.
- Verificar las interacciones de usuario y los flujos de datos REST y GraphQL.
- Superar la cobertura académica del 50 % en sentencias, funciones y líneas, estableciendo un umbral global interno del 70 %.
- Mantener un código analizado por ESLint, una compilación reproducible y evidencias de ejecución.
- Publicar la aplicación mediante GitHub Pages y automatizar su despliegue con GitHub Actions.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Aplicación en el proyecto |
|---|---|
| React y React Hooks | Componentes, estados y efectos de la interfaz. |
| Vite | Servidor de desarrollo y compilación de producción. |
| JavaScript (ES Modules) | Lógica de programación y organización modular. |
| HTML5 y CSS3 | Estructura semántica, estilos y diseño responsive. |
| React Router | Navegación, rutas dinámicas y página 404. |
| Fetch API y AbortController | Solicitudes REST y cancelación de operaciones. |
| GraphQL | Consulta de vuelos y hoteles mediante variables. |
| Apollo Client e InMemoryCache | Ejecución de operaciones GraphQL, caché y actualización. |
| Mock Service Worker (MSW) | Interceptación de solicitudes REST y GraphQL. |
| Jest | Ejecución de pruebas y control de umbrales de cobertura. |
| React Testing Library / DOM Testing Library | Renderizado de componentes y consultas sobre el DOM. |
| Jest DOM | Aserciones sobre elementos de la interfaz. |
| User Event | Simulación de interacciones de usuario. |
| Babel / babel-jest | Transformación de JSX conservando los módulos ESM. |
| jest-fixed-jsdom | Entorno DOM de pruebas con API web compatibles con MSW. |
| V8 | Recopilación de información de cobertura. |
| ESLint | Análisis estático del código y de las pruebas. |
| Git y GitHub | Control de versiones y alojamiento del repositorio. |
| GitHub Actions y GitHub Pages | Integración continua, validación automatizada, compilación y despliegue continuo. |

---

## 🚀 Funcionalidades principales

### Página de inicio

La portada presenta la identidad de Viajes Shiro, información introductoria y un acceso directo a la exploración de destinos.

### Exploración de destinos

La página de destinos recupera seis ciudades mediante REST. Las tarjetas muestran el país, nombre, descripción y actividades populares, además de un enlace para consultar vuelos y hoteles.

| Destino | País | Identificador |
|---|---|---|
| Tokio | Japón | `tokio` |
| Madrid | España | `madrid` |
| Roma | Italia | `roma` |
| Nueva York | Estados Unidos | `nueva-york` |
| Río de Janeiro | Brasil | `rio-de-janeiro` |
| Santiago | Chile | `santiago` |

### Consulta de vuelos y hoteles

Al elegir una ciudad, la aplicación realiza una operación GraphQL que devuelve dos colecciones de alternativas asociadas al identificador del destino.

| Vuelos | Hoteles |
|---|---|
| Aerolínea | Nombre del establecimiento |
| Origen y destino | Fecha de entrada y salida |
| Fecha de salida | Precio por noche en CLP |
| Precio del vuelo en CLP | Disponibilidad |
| Disponibilidad | |

Los datos se presentan con componentes reutilizables. El formato monetario se centraliza mediante `Intl.NumberFormat`, con configuración regional `es-CL` y moneda `CLP`.

### Estados de interfaz y recuperación

| Escenario | Comportamiento de la aplicación |
|---|---|
| Solicitud REST en curso | Informa que se están buscando destinos. |
| Consulta GraphQL en curso | Informa que se están consultando vuelos y hoteles. |
| Respuesta satisfactoria | Presenta la información mediante tarjetas. |
| Error HTTP 500 u otro estado HTTP no satisfactorio | Comunica el problema al usuario. |
| JSON inválido | Distingue el error de procesamiento de un error de conexión. |
| Fallo de red | Informa que no se pudo acceder al servicio. |
| Estructura REST incorrecta | Rechaza los datos que no cumplen el formato esperado. |
| Listado vacío | Presenta un mensaje informativo. |
| Error GraphQL | Muestra un mensaje de error y permite volver a consultar otros destinos. |
| Destino inexistente | Informa que el destino no fue encontrado. |
| Ruta desconocida | Presenta la página 404 con acceso al inicio. |

La página de destinos permite reintentar una consulta fallida. MSW incorpora retrasos artificiales para representar solicitudes asíncronas y permitir observar los estados de carga.

### Actualización y caché

**REST:** el servicio conserva los destinos obtenidos correctamente durante 60 segundos. El botón **Actualizar destinos** fuerza una nueva consulta, sin esperar el vencimiento de la caché. Las solicitudes pueden cancelarse mediante `AbortController` cuando corresponde.

**GraphQL:** Apollo Client administra una caché en memoria con `InMemoryCache`. El botón **Actualizar disponibilidad** ejecuta `refetch()` para obtener una nueva respuesta. La interfaz comunica el estado de actualización y evita repetir la acción mientras está en curso.

---

## 🧩 Arquitectura de integración

```text
                            USUARIO
                               |
                        React / Router
                               |
               +---------------+---------------+
               |                               |
          Destinos.jsx                 DetalleDestino.jsx
               |                               |
       destinosService.js                 Apollo Client
               |                               |
           Fetch API                         GraphQL
               |                               |
        GET /api/destinos                POST /graphql
               |                               |
          Handler REST                   Handler GraphQL
               |                               |
         Lista de destinos                 Vuelos / Hoteles
               |                               |
       DestinoTarjeta.jsx        VueloTarjeta.jsx / HotelTarjeta.jsx
```

La presentación está separada de las operaciones de comunicación y de los datos simulados. Una utilidad común (`urlApi.js`) construye las direcciones de ambos servicios en función del entorno.

### Simulación según el entorno

```text
   Navegador (desarrollo / producción)          Jest (Node.js)
                  |                                  |
          mocks/browser.js                    mocks/server.js
            setupWorker()                       setupServer()
                  |                                  |
                  +----------------+-----------------+
                                   |
                   handlers.js / graphqlHandlers.js
                                   |
                          Respuestas simuladas
```

Los mismos handlers atienden las solicitudes de la aplicación y las pruebas. Esta estrategia evita mantener implementaciones duplicadas del backend simulado y permite verificar la integración de los componentes con sus clientes de comunicación.

---

## 🧱 Mejoras de modularidad — Semana 6

Como respuesta a la retroalimentación de la semana anterior, se extrajeron componentes y utilidades para reducir la duplicación, mejorar la separación de responsabilidades y facilitar las pruebas.

| Módulo | Responsabilidad |
|---|---|
| `DestinoTarjeta.jsx` | Presentar un destino y sus actividades, con acceso al detalle. |
| `VueloTarjeta.jsx` | Presentar la información de un vuelo, su precio y disponibilidad. |
| `HotelTarjeta.jsx` | Presentar los datos de alojamiento, su tarifa y disponibilidad. |
| `BarraNavegacion.jsx` | Centralizar la navegación y la identificación de la ruta activa. |
| `formatoPrecio.js` | Compartir un único formateador monetario. |
| `urlApi.js` | Centralizar la construcción de URL para REST y GraphQL. |
| `destinosService.js` | Encapsular solicitudes, validaciones, errores y caché REST. |
| `server.js` | Reutilizar las simulaciones de MSW en el entorno de pruebas. |

### Beneficios

- Menor duplicación y mayor cohesión de los componentes.
- Separación entre presentación, comunicación y simulación de servicios.
- Aplicación del principio DRY (Don't Repeat Yourself).
- Mayor facilidad de mantenimiento y verificación independiente.
- Compatibilidad de las direcciones de los servicios entre Vite, Jest y GitHub Pages.

### Mejora detectada mediante pruebas

Una prueba del servicio REST reveló que una respuesta JSON inválida podía clasificarse como un error genérico de lectura en el entorno de Jest. La implementación utilizaba `instanceof SyntaxError`, cuya comprobación puede depender del contexto de ejecución del objeto de error.

Se modificó la clasificación para utilizar `error?.name === 'SyntaxError'`, manteniendo el mensaje específico esperado y la causa original del error. La prueba inicialmente fallida pasó tras la corrección, sin alterar la aserción que verificaba el comportamiento.

---

## 🧭 Navegación

Se utiliza `HashRouter` de React Router porque GitHub Pages sirve archivos estáticos. Las rutas internas se resuelven mediante el fragmento de la URL sin depender de reglas de reescritura en el servidor.

| Ruta relativa | Vista |
|---|---|
| `/#/` | Inicio |
| `/#/destinos` | Listado de destinos |
| `/#/destinos/:id` | Detalle de vuelos y hoteles |
| Cualquier otra ruta | Página 404 |

Ejemplo: `/#/destinos/tokio`. El componente de detalle recupera el identificador con `useParams()` y lo utiliza como variable de la operación GraphQL.

En producción, estas rutas se encuentran bajo la base `/viajes-shiro/`.

---

## 📂 Estructura del proyecto

```text
viajes-shiro/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── docs/
│   └── evidencias/
│       ├── 01-pruebas-jest.png
│       ├── 02-cobertura-global.png
│       ├── 03-reporte-cobertura-html.png
│       └── 04-eslint-y-build.png
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── components/
│   │   ├── BarraNavegacion.jsx
│   │   ├── DestinoTarjeta.jsx
│   │   ├── HotelTarjeta.jsx
│   │   └── VueloTarjeta.jsx
│   ├── graphql/
│   │   ├── apolloClient.js
│   │   └── consultas.js
│   ├── mocks/
│   │   ├── browser.js
│   │   ├── datosViajes.js
│   │   ├── graphqlHandlers.js
│   │   ├── handlers.js
│   │   └── server.js
│   ├── pages/
│   │   ├── Inicio.jsx
│   │   ├── Destinos.jsx
│   │   ├── DetalleDestino.jsx
│   │   └── PaginaNoEncontrada.jsx
│   ├── services/
│   │   └── destinosService.js
│   ├── utils/
│   │   ├── formatoPrecio.js
│   │   └── urlApi.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   ├── components/
│   │   ├── DestinoTarjeta.test.jsx
│   │   ├── HotelTarjeta.test.jsx
│   │   └── VueloTarjeta.test.jsx
│   ├── integration/
│   │   ├── App.test.jsx
│   │   └── msw.test.js
│   ├── pages/
│   │   ├── Destinos.test.jsx
│   │   └── DetalleDestino.test.jsx
│   ├── services/
│   │   └── destinosService.test.js
│   ├── utils/
│   │   └── formatoPrecio.test.js
│   ├── setup.js
│   └── styleMock.js
├── .gitignore
├── eslint.config.js
├── index.html
├── jest.config.js
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

### Organización de responsabilidades

| Directorio | Contenido |
|---|---|
| `src/components/` | Componentes de presentación reutilizables y navegación. |
| `src/pages/` | Vistas principales y gestión de los estados de interfaz. |
| `src/services/` | Lógica de acceso REST y procesamiento de respuestas. |
| `src/graphql/` | Configuración del cliente y operaciones GraphQL. |
| `src/mocks/` | Datos, handlers e inicialización de MSW. |
| `src/utils/` | Utilidades transversales. |
| `tests/` | Suites y configuración del entorno automatizado. |
| `evidencias/` | Capturas de los resultados de validación. |
| `.github/workflows/` | Automatización del análisis estático, pruebas, cobertura, compilación y publicación. |

Los directorios generados `node_modules/`, `dist/` y `coverage/` no forman parte de la estructura versionada del código fuente.

---

## ⚙️ Instalación y ejecución

### Requisitos previos

- Git.
- Node.js y npm compatibles con las dependencias del proyecto. El workflow de despliegue utiliza Node.js 22.
- Navegador moderno con soporte para Service Workers.
- Editor de código, como Visual Studio Code (opcional).

### 1. Clonar el repositorio

```bash
git clone https://github.com/PanshoOw/viajes-shiro.git
cd viajes-shiro
```

### 2. Instalar dependencias

```bash
npm ci
```

El comando instala las dependencias de acuerdo con `package-lock.json`. Para ejecutar las pruebas y compilar el proyecto se requieren también las dependencias de desarrollo.

### 3. Ejecutar la aplicación

```bash
npm run dev
```

Vite informa la dirección local. Habitualmente se encuentra en `http://localhost:5173/`, aunque el puerto puede variar.

Ejemplos de acceso local:

- Inicio: `http://localhost:5173/`
- Destinos: `http://localhost:5173/#/destinos`
- Detalle de Tokio: `http://localhost:5173/#/destinos/tokio`

MSW se inicializa en el navegador tanto en desarrollo como en la versión compilada. No se necesita iniciar un servidor REST o GraphQL externo.

### Comandos disponibles

| Comando | Finalidad |
|---|---|
| `npm run dev` | Iniciar Vite en desarrollo. |
| `npm test` | Ejecutar todas las pruebas. |
| `npm run test:watch` | Ejecutar pruebas en modo observación. |
| `npm run test:coverage` | Ejecutar pruebas, medir cobertura y verificar los umbrales. |
| `npm run lint` | Analizar el código con ESLint. |
| `npm run build` | Generar la aplicación de producción. |
| `npm run preview` | Visualizar la compilación de producción localmente. |

---

## 🌐 API REST simulada

### Endpoint

```http
GET /api/destinos
```

En GitHub Pages, la ruta solicitada es `/viajes-shiro/api/destinos`. MSW intercepta la solicitud y proporciona los datos simulados.

### Ejemplo de respuesta

Ejemplo ilustrativo de la estructura esperada (el contenido descriptivo puede variar respecto de los datos del handler):

```json
{
  "destinos": [
    {
      "id": "tokio",
      "nombre": "Tokio",
      "pais": "Japón",
      "descripcion": "Explora la cultura japonesa.",
      "actividades": ["Visitar templos", "Recorrer la ciudad"]
    }
  ]
}
```

La respuesta habitual contiene los seis destinos de demostración.

### Escenarios simulados

| Parámetro de consulta | Respuesta |
|---|---|
| Sin parámetro | HTTP 200 con el listado de destinos. |
| `?simular=500` | HTTP 500. |
| `?simular=json-invalido` | HTTP 200 con contenido JSON inválido. |
| `?simular=red` | Error de red simulado. |

Las simulaciones pueden activarse desde la ruta de la aplicación, por ejemplo `/#/destinos?simular=500`. El servicio gestiona la construcción de la solicitud correspondiente.

### Archivos participantes

- `src/mocks/handlers.js`: define la respuesta y los escenarios REST.
- `src/services/destinosService.js`: ejecuta la solicitud, valida el estado HTTP, procesa el JSON, comprueba la estructura y administra la caché.
- `src/pages/Destinos.jsx`: administra los estados de interfaz y renderiza las tarjetas.
- `src/components/DestinoTarjeta.jsx`: presenta cada destino.

---

## 🔷 API GraphQL simulada

### Endpoint

```http
POST /graphql
```

En producción, se solicita `/viajes-shiro/graphql`. Apollo Client envía la operación y MSW devuelve los datos correspondientes.

### Operación GraphQL

```graphql
query ObtenerOpcionesViaje($destinoId: ID!) {
  opcionesViaje(destinoId: $destinoId) {
    vuelos {
      id
      aerolinea
      origen
      destino
      fechaSalida
      precioCLP
      disponible
    }
    hoteles {
      id
      nombre
      fechaEntrada
      fechaSalida
      precioNocheCLP
      disponible
    }
  }
}
```

### Ejemplo de variables

```json
{
  "destinoId": "tokio"
}
```

### Comportamientos disponibles

| Identificador | Resultado |
|---|---|
| Destino válido | Colecciones de vuelos y hoteles. |
| Destino inexistente, por ejemplo `paris` | Sin opciones de viaje para ese identificador. |
| `error-graphql` | Respuesta con errores GraphQL simulados. |

Durante las pruebas se utilizan también handlers personalizados para representar colecciones vacías y cambios de disponibilidad.

### Archivos participantes

- `src/graphql/apolloClient.js`: configura el enlace HTTP y `InMemoryCache`.
- `src/graphql/consultas.js`: define la operación `ObtenerOpcionesViaje`.
- `src/mocks/graphqlHandlers.js`: intercepta y responde a la operación.
- `src/mocks/datosViajes.js`: reúne las alternativas simuladas.
- `src/pages/DetalleDestino.jsx`: consulta con `useQuery()` y actualiza con `refetch()`.
- `src/components/VueloTarjeta.jsx` y `HotelTarjeta.jsx`: presentan los resultados.

La integración representa el contrato de comunicación de GraphQL mediante respuestas simuladas. No incluye un servidor GraphQL real con esquema ejecutable, resolvers y base de datos.

---

## 🧪 Pruebas funcionales manuales

Los siguientes procedimientos permiten reproducir las comprobaciones funcionales de la semana 5 y verificar la interfaz tras una nueva compilación o publicación. Los resultados de las pruebas automatizadas de la semana 6 se documentan en la sección siguiente.

| ID | Escenario | Procedimiento | Resultado esperado |
|---|---|---|---|
| PF-01 | Consulta REST correcta | Acceder a `/#/destinos`. | Estado de carga y seis destinos visibles. |
| PF-02 | Error HTTP 500 | Acceder a `/#/destinos?simular=500`. | Mensaje de error y alternativas de recuperación. |
| PF-03 | JSON inválido | Acceder a `/#/destinos?simular=json-invalido`. | Mensaje específico de JSON inválido. |
| PF-04 | Error de conexión | Acceder a `/#/destinos?simular=red`. | Mensaje de fallo de conexión. |
| PF-05 | Actualización REST | Abrir Network y presionar **Actualizar destinos**. | Nueva solicitud REST. |
| PF-06 | Consulta GraphQL | Acceder a `/#/destinos/tokio`. | Dos vuelos y dos hoteles asociados a Tokio. |
| PF-07 | Cambio de destino | Navegar de Tokio a Madrid (`/#/destinos/madrid`). | Opciones correspondientes al nuevo destino. |
| PF-08 | Actualización GraphQL | Abrir Network y presionar **Actualizar disponibilidad**. | Nueva consulta mediante `refetch()`. |
| PF-09 | Destino inexistente | Acceder a `/#/destinos/paris`. | Mensaje de destino no encontrado. |
| PF-10 | Error GraphQL | Acceder a `/#/destinos/error-graphql`. | Mensaje informativo de error. |
| PF-11 | Navegación | Recorrer Inicio, Destinos, detalle y una ruta desconocida; recargar la página. | Navegación coherente, página 404 y conservación de la ruta con HashRouter. |

Para inspeccionar las solicitudes, utilizar las herramientas de desarrollo del navegador y su pestaña **Network**. Las rutas de la tabla son relativas a la URL base del proyecto.

---

## ✅ Pruebas automatizadas — Semana 6

### Estrategia de pruebas

Se implementaron pruebas unitarias e integraciones automatizadas para validar tanto los módulos individuales como sus interacciones. Las pruebas se concentran en el comportamiento observable de la interfaz y los resultados de las solicitudes, sin requerir un backend externo.

Jest organiza y ejecuta las suites, mientras que React Testing Library permite renderizar componentes, consultar elementos del DOM y comprobar la respuesta de la aplicación ante acciones del usuario. Las pruebas de integración emplean las implementaciones reales del servicio REST y del cliente GraphQL, con sus solicitudes interceptadas por MSW.

### Configuración del entorno

| Elemento | Configuración |
|---|---|
| `jest.config.js` | Descubrimiento de suites, transformación JSX, ESM, cobertura y umbrales. |
| `jest-fixed-jsdom` | Entorno DOM y compatibilidad de API web con Node.js. |
| `babel-jest` | Transformación de JSX con módulos ESM preservados. |
| `tests/setup.js` | Extensiones Jest DOM y ciclo de vida de MSW. |
| `tests/styleMock.js` | Sustitución de importaciones CSS durante pruebas funcionales. |
| `src/mocks/server.js` | Servidor de interceptación de MSW para Node.js. |

El script de Jest utiliza `node --experimental-vm-modules` para ejecutar las pruebas ESM. La advertencia experimental que Node.js puede mostrar no representa por sí sola un fallo de las pruebas.

### Integración de MSW

El servidor de pruebas comparte los handlers REST y GraphQL con el entorno de navegador. En cada suite se aplica el siguiente ciclo:

```javascript
beforeAll(() => {
  server.listen({
    onUnhandledFrame: 'error'
  })
})

afterEach(() => {
  server.resetHandlers()
})

afterAll(() => {
  server.close()
})
```

- `beforeAll()`: inicia la interceptación y configura los frames sin handler para generar un error.
- `afterEach()`: elimina las sustituciones temporales de handlers.
- `afterAll()`: cierra el servidor de interceptación.

Los handlers personalizados creados con `server.use()` permiten reproducir respuestas incorrectas, errores HTTP, listados vacíos y cambios de disponibilidad sin modificar los handlers originales. Las pruebas de detalle construyen un cliente Apollo independiente por renderizado para evitar la reutilización de su caché entre casos.

### Suites y resultados

| Suite | Clasificación | Casos principales | Superadas |
|---|---|---|---:|
| `components/DestinoTarjeta.test.jsx` | Unitaria | Contenido, actividades y enlace al detalle. | 3/3 |
| `components/VueloTarjeta.test.jsx` | Unitaria | Presentación, precio y disponibilidad. | 3/3 |
| `components/HotelTarjeta.test.jsx` | Unitaria | Presentación, precio y disponibilidad. | 3/3 |
| `utils/formatoPrecio.test.js` | Unitaria | Formato monetario en pesos chilenos. | 4/4 |
| `integration/msw.test.js` | Integración | Interceptación de REST y GraphQL. | 2/2 |
| `services/destinosService.test.js` | Integración | Respuestas, errores y comportamiento de la caché. | 8/8 |
| `pages/Destinos.test.jsx` | Integración | Carga, actualización, errores, recuperación y listado vacío. | 6/6 |
| `pages/DetalleDestino.test.jsx` | Integración | Carga, resultados, errores y actualización GraphQL. | 4/4 |
| `integration/App.test.jsx` | Integración | Portada, navegación, ruta activa y recuperación desde 404. | 3/3 |
| **Total** | **9 suites** | **13 pruebas unitarias y 23 de integración** | **36/36** |

### Matriz de verificación automatizada

| Área | Comportamiento comprobado | Resultado |
|---|---|---|
| Componentes | Información de destinos, vuelos, hoteles y disponibilidad. | Satisfactorio |
| Utilidades | Formato monetario CLP. | Satisfactorio |
| REST | Recuperación correcta de los seis destinos. | Satisfactorio |
| REST | Gestión de HTTP 500, HTTP 503, JSON inválido, error de red y estructura incorrecta. | Satisfactorio |
| Caché REST | Reutilización de datos y actualización forzada mediante nuevas solicitudes. | Satisfactorio |
| Página Destinos | Indicadores de carga, actualización y renderizado de tarjetas. | Satisfactorio |
| Página Destinos | Mensajes de error, reintento y listado vacío. | Satisfactorio |
| GraphQL | Interceptación de la operación con la variable de destino. | Satisfactorio |
| Página DetalleDestino | Vuelos, hoteles, estados de carga y disponibilidad. | Satisfactorio |
| Página DetalleDestino | Error GraphQL, destino inexistente y actualización con colecciones vacías. | Satisfactorio |
| Navegación | Inicio, acceso a Destinos, ruta activa, página 404 y regreso al inicio. | Satisfactorio |

### Ejecutar las pruebas

Todas las suites:

```bash
npm test
```

Una suite específica:

```bash
npm test -- tests/pages/Destinos.test.jsx
```

Modo observación:

```bash
npm run test:watch
```

Pruebas con cobertura:

```bash
npm run test:coverage
```

### Resultado de ejecución registrado

La ejecución final local con cobertura produjo el siguiente resumen:

```text
Test Suites: 9 passed, 9 total
Tests:       36 passed, 36 total
Snapshots:   0 total
Time:        10.406 s
Ran all test suites.
```

El tiempo registrado corresponde a una ejecución concreta y puede variar según el equipo. Las 36 pruebas se completaron satisfactoriamente; no se utilizaron snapshots.

### Resultados de cobertura

Jest utiliza el proveedor de cobertura `v8` y el patrón `src/**/*.{js,jsx}` para incluir los archivos JavaScript y JSX de `src`, incluso aquellos sin pruebas. No se excluyeron archivos de ese conjunto para incrementar los porcentajes.

| Métrica | Mínimo académico | Umbral interno | Cobertura registrada | Resultado |
|---|---:|---:|---:|---|
| Sentencias (Statements) | 50 % | 70 % | **95,56 % (1013/1060)** | Superado |
| Ramas (Branches) | No especificado | 70 % | **93,84 % (122/130)** | Superado |
| Funciones (Functions) | 50 % | 70 % | **92,00 % (23/25)** | Superado |
| Líneas (Lines) | 50 % | 70 % | **95,56 % (1013/1060)** | Superado |

Las tres métricas exigidas superan el 50 % solicitado en la actividad y también el umbral voluntario del 70 %. La cobertura no equivale a una garantía de ausencia de defectos; indica qué partes del código fueron ejecutadas durante las pruebas.

#### Evolución de la cobertura

| Métrica | 8 suites / 33 pruebas | 9 suites / 36 pruebas | Diferencia |
|---|---:|---:|---:|
| Sentencias | 79,71 % | 95,56 % | +15,85 pp |
| Ramas | 89,51 % | 93,84 % | +4,33 pp |
| Funciones | 70,83 % | 92,00 % | +21,17 pp |
| Líneas | 79,71 % | 95,56 % | +15,85 pp |

Las pruebas de navegación añadieron la ejecución de `App.jsx`, la barra de navegación, la página de inicio, la página 404 y la configuración de Apollo Client.

#### Cobertura por archivo

Los porcentajes de la siguiente tabla corresponden al reporte final de Jest.

| Archivo | Stmts | Branch | Funcs | Lines | Líneas sin cubrir |
|---|---:|---:|---:|---:|---|
| **All files** | **95,56 %** | **93,84 %** | **92 %** | **95,56 %** | — |
| `src/App.jsx` | 100 % | 100 % | 100 % | 100 % | — |
| `src/main.jsx` | 0 % | 0 % | 0 % | 0 % | 1–26 |
| `components/BarraNavegacion.jsx` | 100 % | 100 % | 100 % | 100 % | — |
| `components/DestinoTarjeta.jsx` | 100 % | 100 % | 100 % | 100 % | — |
| `components/HotelTarjeta.jsx` | 100 % | 100 % | 100 % | 100 % | — |
| `components/VueloTarjeta.jsx` | 100 % | 100 % | 100 % | 100 % | — |
| `graphql/apolloClient.js` | 100 % | 100 % | 100 % | 100 % | — |
| `graphql/consultas.js` | 100 % | 100 % | 100 % | 100 % | — |
| `mocks/browser.js` | 0 % | 0 % | 0 % | 0 % | 1–8 |
| `mocks/datosViajes.js` | 98,79 % | 85,71 % | 100 % | 98,79 % | 54 |
| `mocks/graphqlHandlers.js` | 100 % | 100 % | 100 % | 100 % | — |
| `mocks/handlers.js` | 100 % | 100 % | 100 % | 100 % | — |
| `mocks/server.js` | 100 % | 100 % | 100 % | 100 % | — |
| `pages/Destinos.jsx` | 99,40 % | 96,15 % | 100 % | 99,40 % | 63 |
| `pages/DetalleDestino.jsx` | 99,36 % | 100 % | 100 % | 99,36 % | 24 |
| `pages/Inicio.jsx` | 100 % | 100 % | 100 % | 100 % | — |
| `pages/PaginaNoEncontrada.jsx` | 100 % | 100 % | 100 % | 100 % | — |
| `services/destinosService.js` | 93,15 % | 93,02 % | 100 % | 93,15 % | 28–29, 61–62, 70–75 |
| `utils/formatoPrecio.js` | 100 % | 100 % | 100 % | 100 % | — |
| `utils/urlApi.js` | 100 % | 50 % | 100 % | 100 % | 2 |

Los archivos `main.jsx` y `browser.js` corresponden al arranque de la aplicación y del Service Worker en un navegador real. Permanecen incluidos en la medición, aunque las pruebas ejecutan la aplicación mediante `MemoryRouter` y la infraestructura de interceptación de Node.js.

También existen caminos de ejecución no cubiertos en otros módulos. No se afirma haber alcanzado el 100 % de cobertura ni haber validado todos los escenarios posibles.

#### Umbrales mínimos automatizados

La configuración establece los siguientes valores globales:

```javascript
coverageThreshold: {
  global: {
    statements: 70,
    branches: 70,
    functions: 70,
    lines: 70
  }
}
```

Si alguna de las métricas desciende por debajo del 70 %, la ejecución con cobertura devuelve un resultado fallido, incluso si todas las pruebas individuales pasan.

#### Informes generados

| Archivo | Utilidad |
|---|---|
| `coverage/index.html` | Informe HTML navegable por directorios y archivos. |
| `coverage/coverage-summary.json` | Resumen de métricas en formato JSON. |
| `coverage/lcov.info` | Reporte LCOV para herramientas compatibles de análisis. |
| `coverage/lcov-report/index.html` | Vista HTML adicional del reporte LCOV. |

Para abrir el informe en Windows después de generar la cobertura:

```cmd
start coverage/index.html
```

La carpeta `coverage/` se genera automáticamente y está excluida del control de versiones y de ESLint. Las capturas relevantes se conservan por separado en `evidencias/`.

---

## 📸 Evidencias de validación

Las siguientes evidencias documentan los resultados de la semana 6. Las capturas se almacenan en el repositorio para que puedan consultarse sin ejecutar previamente el proyecto.

### Evidencia 1 — Ejecución de Jest

Validación de las nueve suites y las 36 pruebas satisfactorias.

![Ejecución satisfactoria de 9 suites y 36 pruebas](evidencias/01-pruebas-jest.png)

### Evidencia 2 — Cobertura global

Resultado obtenido al ejecutar `npm run test:coverage`, con las cuatro métricas globales y el detalle por archivo.

![Resultados de cobertura de Jest](evidencias/02-cobertura-global.png)

### Evidencia 3 — Reporte HTML

Visualización del informe de cobertura generado por Jest en el navegador.

![Informe HTML de cobertura](evidencias/03-reporte-cobertura-html.png)

### Evidencia 4 — Análisis estático y compilación de producción

Validación satisfactoria del código mediante ESLint, con cero errores y cero advertencias, y compilación de producción mediante Vite.

![Validación satisfactoria de ESLint y compilación de Vite](evidencias/04-eslint-y-build.png)

---

## 🔍 Calidad del código

### Análisis estático

```bash
npm run lint
```

ESLint analiza el código fuente, los archivos de configuración y las pruebas según las reglas definidas en el proyecto. Se excluyen los directorios generados `dist/` y `coverage/`, además de `public/mockServiceWorker.js`, distribuido por MSW.

Resultado de la validación local final: **0 errores y 0 advertencias**.

### Compilación y vista previa

```bash
npm run build
npm run preview
```

La compilación genera los recursos estáticos en `dist/`. La vista previa permite revisar localmente esos archivos antes de publicar una nueva versión.

### Resumen de validaciones locales

| Validación | Resultado registrado |
|---|---|
| Jest | 9/9 suites y 36/36 pruebas satisfactorias. |
| Cobertura | Todas las métricas superan el umbral global del 70 %. |
| ESLint | Sin errores ni advertencias. |
| Vite build | Compilación de producción satisfactoria. |

### Trazabilidad de los requisitos de la semana 6

| Requisito académico | Implementación | Evidencia |
|---|---|---|
| Utilización de Jest | Configuración de Jest y nueve suites. | `jest.config.js`, `tests/`, evidencia 1. |
| Utilización de React Testing Library | Pruebas de componentes, páginas e interacciones. | Suites JSX, evidencia 1. |
| Simulación de integraciones con MSW | Reutilización de handlers REST y GraphQL en Node.js. | `src/mocks/server.js`, `tests/setup.js`, `msw.test.js`. |
| Cobertura superior al 50 % en sentencias, funciones y líneas | 95,56 %, 92 % y 95,56 %, respectivamente. | Evidencias 2 y 3. |
| Organización y documentación | Suites clasificadas por responsabilidad y procedimientos reproducibles. | Estructura del proyecto y presente README. |

Esta matriz documenta los requisitos técnicos verificados, sin anticipar la calificación que determine el docente.

---

## 🎨 Diseño visual y accesibilidad

### Identidad visual

La estética de Viajes Shiro combina tonos marinos, turquesa y arena, acompañados de elementos gráficos vinculados a los viajes.

| Color | Código hexadecimal |
|---|---|
| Azul profundo | `#123047` |
| Turquesa | `#168A8A` |
| Arena | `#F5F0E7` |
| Dorado cálido | `#E9AD62` |
| Blanco | `#FFFFFF` |

### Diseño responsive

Los estilos emplean CSS Grid, Flexbox y media queries para adaptar la navegación, la portada, las tarjetas y los estados de interfaz a distintos tamaños de pantalla.

### Accesibilidad

La aplicación incorpora HTML semántico, enlaces para navegación, botones para acciones, identificación visual de la ruta activa, indicadores de carga con `output`, mensajes de error con `role="alert"`, elementos decorativos con `aria-hidden`, estilos de foco y consideración de las preferencias de movimiento reducido.

Las pruebas con React Testing Library utilizan roles accesibles y nombres de elementos cuando corresponde. Esto contribuye a comprobar la semántica de la interfaz, pero no constituye una auditoría integral de accesibilidad ni una certificación WCAG.

---

## 🌐 Publicación en GitHub Pages

La aplicación se encuentra publicada en:

https://panshoow.github.io/viajes-shiro/

El archivo `.github/workflows/deploy.yml` configura el despliegue automático al incorporar cambios a `main` y permite también la ejecución manual del workflow.

```text
Push a main
     |
     v
 GitHub Actions
     |
     v
 build: instalar dependencias
     |
     v
 Ejecutar ESLint
     |
     v
 Ejecutar Jest y validar cobertura
     |
     v
 Compilar mediante Vite
     |
     v
 Subir artefacto dist/
     |
     v
 deploy: publicar en GitHub Pages
```

La tarea `deploy` depende de la finalización satisfactoria de `build`. Vite utiliza `/viajes-shiro/` como ruta base de producción y React Router administra las rutas internas mediante `HashRouter`. MSW se inicializa en la aplicación publicada para ofrecer las integraciones simuladas.

El workflow automatiza la integración y el despliegue continuo (CI/CD). Antes de compilar y publicar la aplicación, ejecuta ESLint y las pruebas automatizadas mediante Jest, verificando también el cumplimiento de los umbrales globales de cobertura del 70 %. Si alguna de estas validaciones falla, el proceso de despliegue se interrumpe.

---

## 🌍 Compatibilidad entre navegadores

Durante la semana 5 se realizaron comprobaciones manuales de la aplicación publicada en Google Chrome, Microsoft Edge y Mozilla Firefox, según el registro del desarrollador.

| Navegador | Resultado general comunicado | Tipo de evidencia disponible |
|---|---|---|
| Google Chrome | Funcionamiento satisfactorio | Registro de comprobación manual. |
| Microsoft Edge | Funcionamiento satisfactorio | Registro de comprobación manual. |
| Mozilla Firefox | Funcionamiento satisfactorio | Registro de comprobación manual. |

No se conservan capturas individuales por navegador de aquella ejecución ni un detalle desglosado de cada escenario por navegador. Por ello, no se atribuye un resultado específico a cada combinación de navegador y caso funcional.

Las pruebas automatizadas de la semana 6 se ejecutan en un entorno JSDOM sobre Node.js; no sustituyen las comprobaciones visuales ni las pruebas de extremo a extremo en navegadores reales. Se recomienda repetir los procedimientos de la sección de pruebas funcionales manuales después de publicar una nueva versión.

---

## 📌 Alcance y limitaciones

Viajes Shiro es un proyecto académico de demostración. Los datos de destinos, fechas, precios y disponibilidad se utilizan con fines ilustrativos.

- No existe una base de datos persistente ni un backend REST o GraphQL real.
- No se realizan reservas, pagos ni consultas a inventarios comerciales.
- No se implementa autenticación de usuarios.
- La caché REST y la caché de Apollo Client se mantienen en memoria.
- Los informes de cobertura no equivalen a una garantía de ausencia de errores.
- El arranque del Service Worker y la aplicación en un navegador real no se cubren mediante las suites actuales de Jest.
- No se incorpora una suite E2E con un navegador real ni una auditoría exhaustiva de rendimiento, seguridad o accesibilidad.

Estas limitaciones son coherentes con el alcance de la actividad de integración frontend y pruebas automatizadas.

---

## 🎓 Información académica

| Campo | Información |
|---|---|
| Institución | Duoc UC |
| Carrera | Analista Programador |
| Asignatura | Desarrollo Frontend II |
| Código | PFY2202 |
| Experiencia de aprendizaje | 2 |
| Semana 5 | Evaluación sumativa — Integrando nuestro frontend con backend. |
| Semana 6 | Evaluación formativa — Desarrollando y ejecutando pruebas unitarias. |
| Modalidad | Individual |
| Proyecto | Viajes Shiro |

El desarrollo de la semana 6 se realiza sobre el repositorio original de la semana 5 para mantener la continuidad del código y su historial de versiones. Se conserva el nombre `viajes-shiro`, en lugar de la nomenclatura de repositorio sugerida en las instrucciones de esta semana.

---

## 🔗 Referencias técnicas

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Apollo Client](https://www.apollographql.com/docs/react/)
- [Mock Service Worker](https://mswjs.io/)
- [Jest](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [ESLint](https://eslint.org/)
- [GitHub Pages](https://docs.github.com/en/pages)

---

## 🐶 Viajes Shiro

### Descubre el mundo, vive nuevas historias.

Proyecto académico que integra React, REST, GraphQL, simulación de servicios, arquitectura modular y pruebas automatizadas, con publicación web y resultados reproducibles.
