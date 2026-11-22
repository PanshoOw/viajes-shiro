# ✈️ Viajes Shiro

### Descubre el mundo, vive nuevas historias. 🐶

**Sitio web:** https://panshoow.github.io/viajes-shiro/  
**Código fuente:** https://github.com/PanshoOw/viajes-shiro

Aplicación web desarrollada con **React, Vite, React Router, Apollo Client y Mock Service Worker (MSW)** que simula una agencia de viajes mediante la integración de servicios REST y GraphQL. **Disponible en GitHub Pages.**

---

## 📖 Descripción del proyecto

**Viajes Shiro** es una aplicación web que permite explorar destinos turísticos y consultar alternativas de vuelos y hoteles para planificar viajes.

Su objetivo principal es demostrar la integración entre componentes frontend desarrollados con React y servicios backend simulados mediante dos tecnologías de comunicación:

- **REST:** utilizado para obtener información general de los destinos turísticos disponibles.
- **GraphQL:** utilizado para consultar vuelos y hoteles asociados a un destino específico.

La aplicación incorpora navegación dinámica, estados de carga, manejo de errores, validación de respuestas, optimización de consultas y una interfaz adaptable a diferentes dispositivos.

El proyecto fue desarrollado para la asignatura **Desarrollo Frontend II (PFY2202)** de Duoc UC, correspondiente a la evaluación sumativa de la semana 5, segunda experiencia de aprendizaje.

---

## 🎯 Objetivos

### Objetivo general

Desarrollar una aplicación web utilizando React que integre servicios REST y GraphQL simulados, permitiendo consultar destinos turísticos, vuelos y hoteles mediante una interfaz funcional, organizada y responsive.

### Objetivos específicos

- Implementar una aplicación frontend utilizando React y Vite.
- Configurar la navegación mediante React Router.
- Simular servicios REST y GraphQL utilizando Mock Service Worker.
- Consumir una API REST mediante la Fetch API.
- Implementar consultas GraphQL utilizando Apollo Client.
- Obtener información específica mediante variables GraphQL.
- Administrar estados mediante hooks de React.
- Mostrar indicadores durante las solicitudes asíncronas.
- Gestionar errores de conexión, respuestas HTTP y datos inválidos.
- Incorporar mecanismos de actualización de información.
- Optimizar consultas mediante caché en memoria.
- Organizar el código en componentes, páginas y servicios.
- Implementar una interfaz responsive.
- Publicar la aplicación mediante GitHub Pages y automatizar su despliegue con GitHub Actions.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Responsabilidad |
|---|---|
| React | Desarrollo de componentes e interfaces. |
| Vite | Entorno de desarrollo y compilación. |
| JavaScript | Implementación de la lógica de programación. |
| HTML5 | Estructura semántica de la aplicación. |
| CSS3 | Estilos personalizados y diseño responsive. |
| React Router | Navegación entre páginas y rutas dinámicas. |
| Mock Service Worker | Simulación de servicios REST y GraphQL. |
| Fetch API | Obtención de destinos turísticos mediante REST. |
| GraphQL | Consultas estructuradas de vuelos y hoteles. |
| Apollo Client | Ejecución y administración de consultas GraphQL. |
| InMemoryCache | Almacenamiento temporal de resultados GraphQL. |
| React Hooks | Gestión de estados y efectos. |
| AbortController | Cancelación de solicitudes REST. |
| ESLint | Análisis estático y calidad del código. |
| Git y GitHub | Control de versiones y alojamiento del código fuente. |

---

## 🚀 Funcionalidades principales

### 🏠 Página de inicio

La aplicación presenta una página de bienvenida con la identidad visual de Viajes Shiro.

Incluye información introductoria sobre la agencia y un botón que permite acceder a los destinos turísticos.

La interfaz utiliza una estética inspirada en los viajes, con una combinación de azul profundo, turquesa, tonos arena y elementos decorativos.

### 🌍 Exploración de destinos

Los usuarios pueden consultar los destinos disponibles mediante una API REST simulada.

Cada destino incluye:

- Identificador único.
- Nombre de la ciudad.
- País.
- Descripción turística.
- Actividades populares.

Actualmente se incluyen seis destinos de demostración:

| Destino | País |
|---|---|
| Tokio | Japón |
| Madrid | España |
| Roma | Italia |
| Nueva York | Estados Unidos |
| Río de Janeiro | Brasil |
| Santiago | Chile |

Los destinos se presentan mediante tarjetas dinámicas.

Cada tarjeta incorpora un enlace que permite consultar las alternativas de vuelos y hoteles correspondientes.

### ✈️ Consulta de vuelos

Al seleccionar un destino, la aplicación utiliza GraphQL para recuperar las alternativas de vuelos disponibles.

Cada vuelo incluye:

- Aerolínea.
- Ciudad de origen.
- Ciudad de destino.
- Fecha de salida.
- Precio expresado en pesos chilenos.
- Estado de disponibilidad.

Los vuelos se presentan mediante tarjetas que permiten comparar las alternativas.

### 🏨 Consulta de hoteles

La aplicación también permite consultar hoteles asociados al destino seleccionado.

Cada hotel incluye:

- Nombre del establecimiento.
- Fecha de entrada.
- Fecha de salida.
- Precio por noche expresado en pesos chilenos.
- Estado de disponibilidad.

La información se obtiene mediante la misma operación GraphQL utilizada para consultar los vuelos.

### 🔄 Actualización de disponibilidad

La página de detalle incorpora un botón **Actualizar disponibilidad**.

Esta funcionalidad utiliza `refetch()` de Apollo Client para repetir la consulta GraphQL y solicitar información actualizada.

Durante la actualización se comunica al usuario que la operación se encuentra en proceso.

### ⏳ Indicadores de carga

La aplicación muestra mensajes informativos mientras se ejecutan solicitudes HTTP.

Para REST:

**Estamos buscando los mejores destinos para ti...**

Para GraphQL:

**Consultando vuelos y hoteles disponibles...**

Los servicios simulados incorporan retrasos artificiales para permitir comprobar estos estados.

### ⚠️ Manejo de errores

La integración REST contempla diferentes escenarios:

| Situación | Comportamiento |
|---|---|
| Respuesta HTTP correcta | Muestra los destinos disponibles. |
| Error HTTP 500 | Informa de un problema temporal del servidor. |
| JSON inválido | Informa que el servidor devolvió información incorrecta. |
| Error de conexión | Informa que no fue posible conectar con el servicio. |
| Estructura de datos incorrecta | Informa que la respuesta no cumple el formato esperado. |

La aplicación diferencia los errores producidos durante la conexión de aquellos generados al procesar la información recibida.

En las consultas GraphQL también se administran estados de carga, errores y resultados sin información.

### 🔁 Recuperación ante errores

La interfaz incorpora alternativas de recuperación.

En la página de destinos, el usuario puede:

- Reintentar una solicitud fallida.
- Regresar a la página principal.

En las páginas de detalle, puede regresar al listado de destinos y consultar otras alternativas.

### ⚡ Optimización de consultas

La aplicación utiliza dos mecanismos de caché.

**Caché REST**

El servicio de destinos almacena temporalmente las respuestas correctas en memoria.

Los datos tienen una vigencia de **60 segundos**.

Una vez vencido ese periodo, la siguiente consulta solicita información nuevamente.

También existe un botón **Actualizar destinos** que permite forzar una nueva solicitud sin esperar el vencimiento de la caché.

**Caché GraphQL**

Apollo Client administra una caché en memoria mediante `InMemoryCache`.

Esto permite reutilizar resultados de consultas anteriores cuando corresponde.

La función `refetch()` permite solicitar nuevamente la información al servicio GraphQL.

---

## 🧭 Navegación

La aplicación utiliza React Router y `HashRouter`.

Las rutas disponibles son:

| Ruta | Descripción |
|---|---|
| `/#/` | Página de inicio. |
| `/#/destinos` | Listado de destinos turísticos. |
| `/#/destinos/:id` | Consulta de vuelos y hoteles de un destino. |
| Otras rutas | Página 404. |

### Rutas dinámicas

Cada destino utiliza un identificador único.

Por ejemplo:

```text
/#/destinos/tokio
/#/destinos/madrid
/#/destinos/roma
```

El identificador se obtiene mediante el hook `useParams()` de React Router.

Posteriormente, se utiliza como variable en la consulta GraphQL.

### ¿Por qué utilizamos HashRouter?

GitHub Pages es un servicio de alojamiento estático.

`HashRouter` permite gestionar la navegación mediante el fragmento `#` de la URL, evitando depender de reglas de reescritura del servidor para resolver rutas internas.

---

## 📂 Estructura del proyecto

```text
viajes-shiro/
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── public/
│   └── mockServiceWorker.js
│
├── src/
│   ├── components/
│   │   └── BarraNavegacion.jsx
│   │
│   ├── graphql/
│   │   ├── apolloClient.js
│   │   └── consultas.js
│   │
│   ├── mocks/
│   │   ├── browser.js
│   │   ├── datosViajes.js
│   │   ├── graphqlHandlers.js
│   │   └── handlers.js
│   │
│   ├── pages/
│   │   ├── Inicio.jsx
│   │   ├── Destinos.jsx
│   │   ├── DetalleDestino.jsx
│   │   └── PaginaNoEncontrada.jsx
│   │
│   ├── services/
│   │   └── destinosService.js
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

### Organización de responsabilidades

**`components/`**

Contiene componentes reutilizables relacionados con la interfaz y la navegación.

**`pages/`**

Contiene las páginas principales de la aplicación.

**`services/`**

Centraliza el consumo REST, la validación de respuestas, el manejo de errores y la caché de destinos.

**`graphql/`**

Contiene la configuración de Apollo Client y las operaciones GraphQL utilizadas por la aplicación.

**`mocks/`**

Contiene los handlers REST y GraphQL, los datos simulados y la configuración de Mock Service Worker.

Esta organización permite separar las responsabilidades de presentación, navegación y comunicación con los servicios.

---

## ⚙️ Instalación y ejecución

### Requisitos previos

Para ejecutar el proyecto se requiere:

- Node.js en una versión compatible con Vite.
- npm.
- Un navegador web moderno.
- Un editor de código, preferentemente Visual Studio Code.

### 1. Obtener el proyecto

Clonar el repositorio público desde GitHub:

```bash
git clone https://github.com/PanshoOw/viajes-shiro.git
```

### 2. Abrir la carpeta del proyecto

```bash
cd viajes-shiro
```

### 3. Instalar las dependencias

```bash
npm install
```

Este comando instalará las dependencias definidas en `package.json`.

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Vite mostrará la dirección local de la aplicación.

Generalmente:

```text
http://localhost:5173/
```

El puerto puede variar si ya se encuentra ocupado.

### 5. Acceder a la aplicación

Abrir en el navegador:

```text
http://localhost:5173/
```

Para explorar destinos:

```text
http://localhost:5173/#/destinos
```

Para consultar vuelos y hoteles de Tokio:

```text
http://localhost:5173/#/destinos/tokio
```

**Importante:** MSW se inicializa tanto en el servidor de desarrollo (`npm run dev`) como en la versión publicada en GitHub Pages. Las API REST y GraphQL están simuladas; no requieren un backend externo.

---

## 🌐 API REST simulada

La aplicación utiliza Mock Service Worker para simular un servicio REST.

### Endpoint

```http
GET /api/destinos
```

En GitHub Pages, el endpoint se solicita bajo `/viajes-shiro/api/destinos`.

### Respuesta

El servicio devuelve un objeto JSON que contiene un arreglo de destinos.

Ejemplo simplificado:

```json
{
  "destinos": [
    {
      "id": "tokio",
      "nombre": "Tokio",
      "pais": "Japón",
      "descripcion": "Una ciudad donde la tradición japonesa convive con la tecnología y la modernidad.",
      "actividades": [
        "Visitar templos",
        "Explorar Akihabara",
        "Disfrutar la gastronomía japonesa"
      ]
    }
  ]
}
```

### Implementación

**`src/mocks/handlers.js`**

Define la respuesta REST simulada.

**`src/services/destinosService.js`**

Realiza las solicitudes HTTP mediante `fetch()`, comprueba los estados HTTP, procesa las respuestas y administra la caché.

**`src/pages/Destinos.jsx`**

Consume el servicio y presenta la información en la interfaz.

---

## 🔷 API GraphQL simulada

La aplicación utiliza MSW para simular un endpoint GraphQL.

### Endpoint

```http
POST /graphql
```

En GitHub Pages, el endpoint se solicita bajo `/viajes-shiro/graphql`.

### Operación implementada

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

### Variables

Para consultar las alternativas de Tokio:

```json
{
  "destinoId": "tokio"
}
```

### Respuesta

El servicio devuelve información agrupada en dos colecciones:

```text
opcionesViaje
├── vuelos
│   ├── id
│   ├── aerolinea
│   ├── origen
│   ├── destino
│   ├── fechaSalida
│   ├── precioCLP
│   └── disponible
│
└── hoteles
    ├── id
    ├── nombre
    ├── fechaEntrada
    ├── fechaSalida
    ├── precioNocheCLP
    └── disponible
```

### Implementación

**`src/graphql/apolloClient.js`**

Configura Apollo Client, el enlace HTTP y la caché.

**`src/graphql/consultas.js`**

Define la operación GraphQL `ObtenerOpcionesViaje`.

**`src/mocks/graphqlHandlers.js`**

Intercepta la operación GraphQL y devuelve información simulada.

**`src/mocks/datosViajes.js`**

Contiene los datos ficticios de vuelos y hoteles asociados a cada destino.

**`src/pages/DetalleDestino.jsx`**

Ejecuta la consulta mediante `useQuery()` y presenta los resultados.

### Consideración técnica

El backend GraphQL es simulado.

MSW intercepta las operaciones configuradas y devuelve respuestas compatibles con GraphQL.

No se implementa un servidor GraphQL completo con un esquema ejecutable y resolvers independientes.

---

## 🧪 Pruebas funcionales

Las siguientes pruebas permiten verificar las principales funcionalidades de la aplicación.

### Prueba 1: Consulta REST correcta

**Ruta:**

```text
/#/destinos
```

**Resultado esperado:**

- Se muestra el indicador de carga.
- MSW intercepta `GET /api/destinos`.
- El servicio responde con HTTP 200.
- Se muestran seis destinos turísticos.

### Prueba 2: Error HTTP 500

**Ruta:**

```text
/#/destinos?simular=500
```

**Resultado esperado:**

- MSW devuelve una respuesta HTTP 500.
- La aplicación muestra un mensaje de error.
- Se presentan alternativas de recuperación.

### Prueba 3: JSON inválido

**Ruta:**

```text
/#/destinos?simular=json-invalido
```

**Resultado esperado:**

La aplicación informa que el servidor devolvió información JSON inválida.

Este escenario permite comprobar que se distingue un error de procesamiento de datos de un problema de conexión.

### Prueba 4: Error de conexión

**Ruta:**

```text
/#/destinos?simular=red
```

**Resultado esperado:**

La aplicación informa que no fue posible establecer comunicación con el servicio de destinos.

### Prueba 5: Actualización de destinos

1. Ingresar a Destinos.
2. Esperar a que aparezcan los resultados.
3. Abrir las herramientas de desarrollo del navegador.
4. Seleccionar la pestaña Network.
5. Presionar **Actualizar destinos**.

**Resultado esperado:**

Se realiza una nueva solicitud HTTP y se actualiza la caché de destinos.

### Prueba 6: Consulta GraphQL

**Ruta:**

```text
/#/destinos/tokio
```

**Resultado esperado:**

- Apollo Client ejecuta `ObtenerOpcionesViaje`.
- Se realiza una solicitud `POST /graphql`.
- MSW responde con HTTP 200.
- La interfaz presenta dos vuelos y dos hoteles asociados a Tokio.

### Prueba 7: Cambio de destino

Ingresar a:

```text
/#/destinos/madrid
```

**Resultado esperado:**

La aplicación muestra las alternativas correspondientes a Madrid y no reutiliza incorrectamente los datos de Tokio.

### Prueba 8: Actualización GraphQL

1. Ingresar al detalle de Tokio.
2. Abrir Network.
3. Presionar **Actualizar disponibilidad**.
4. Comprobar la solicitud HTTP.

**Resultado esperado:**

Apollo Client ejecuta nuevamente la consulta GraphQL mediante `refetch()`.

### Prueba 9: Destino inexistente

Ingresar a:

```text
/#/destinos/paris
```

**Resultado esperado:**

La interfaz informa que no existen opciones disponibles para el destino solicitado.

### Prueba 10: Error GraphQL simulado

Ingresar a:

```text
/#/destinos/error-graphql
```

**Resultado esperado:**

La operación GraphQL devuelve un error simulado y la aplicación presenta un mensaje informativo.

### Prueba 11: Navegación

Comprobar las siguientes situaciones:

- Navegación desde Inicio hasta Destinos.
- Acceso al detalle de un destino.
- Regreso al listado.
- Funcionamiento de rutas dinámicas.
- Visualización de la página 404.
- Actualización del navegador sin perder la ruta seleccionada.

---

## 🧩 Arquitectura de integración

La aplicación integra dos mecanismos de comunicación:

```text
                       USUARIO
                          |
                          v
                     VIAJES SHIRO
                          |
                          v
                     React Router
                          |
             +------------+------------+
             |                         |
             v                         v
         Destinos.jsx           DetalleDestino.jsx
             |                         |
             v                         v
      destinosService.js           Apollo Client
             |                         |
             v                         v
          Fetch API                   GraphQL
             |                         |
             v                         v
      GET /api/destinos          POST /graphql
             |                         |
             v                         v
         MSW REST                  MSW GraphQL
             |                         |
             v                         v
      Lista de destinos          Vuelos y hoteles
             |                         |
             +------------+------------+
                          |
                          v
                    Interfaz React
```

### Ventajas de esta organización

La aplicación separa los servicios según su responsabilidad.

REST proporciona el listado general de destinos.

GraphQL permite solicitar información asociada al destino seleccionado.

Los componentes React administran la presentación y las interacciones del usuario.

Los servicios y clientes de comunicación centralizan la obtención de información.

---

## 🎨 Diseño visual

Viajes Shiro utiliza una identidad gráfica inspirada en los viajes, el mar y los paisajes naturales.

### Paleta de colores

| Color | Código |
|---|---|
| Azul profundo | `#123047` |
| Turquesa | `#168A8A` |
| Arena | `#F5F0E7` |
| Dorado cálido | `#E9AD62` |
| Blanco | `#FFFFFF` |

### Diseño responsive

La interfaz utiliza CSS Grid, Flexbox y media queries para adaptar los componentes a diferentes tamaños de pantalla.

Se consideran especialmente:

- Menú de navegación.
- Página de inicio.
- Tarjetas de destinos.
- Tarjetas de vuelos.
- Tarjetas de hoteles.
- Mensajes de error y carga.
- Botones y alternativas de navegación.

---

## ♿ Accesibilidad

La aplicación incorpora prácticas básicas de accesibilidad:

- Utilización de HTML semántico.
- Uso de enlaces para navegación.
- Uso de botones para ejecutar acciones.
- Identificación visual de la ruta activa.
- Indicadores de carga mediante `output`.
- Mensajes de error mediante `role="alert"`.
- Identificación de elementos decorativos mediante `aria-hidden`.
- Consideración de las preferencias de movimiento reducido.
- Estilos de foco para navegación mediante teclado.
- Diseño adaptable a dispositivos móviles.

---

## 🔍 Calidad del código

El proyecto utiliza ESLint para analizar el código fuente y detectar posibles problemas.

### Ejecutar ESLint

```bash
npm run lint
```

### Generar la compilación de producción

```bash
npm run build
```

Este comando genera los archivos estáticos de la aplicación en el directorio `dist`.

### Vista previa de producción

```bash
npm run preview
```

**Importante:** la compilación de producción incluye la configuración para inicializar MSW. Después de `npm run build`, ejecuta `npm run preview` para verificar localmente la versión compilada; la aplicación también está publicada en GitHub Pages.

---

## 🌐 Publicación en GitHub Pages

La aplicación está publicada en GitHub Pages y su despliegue se realiza automáticamente mediante GitHub Actions.

La publicación utiliza:

- Un repositorio público de GitHub.
- La compilación de producción generada mediante Vite.
- La configuración de la ruta base del proyecto.
- React Router mediante `HashRouter`.
- MSW configurado para interceptar solicitudes REST y GraphQL en la versión publicada.

**GitHub Pages:** https://panshoow.github.io/viajes-shiro/

El workflow `.github/workflows/deploy.yml` separa la compilación y la publicación en dos trabajos: `build` y `deploy` (`needs: build`).

Vite utiliza la ruta base `/viajes-shiro/` para generar correctamente los recursos estáticos.

La navegación se implementa mediante HashRouter.

Los servicios REST y GraphQL se simulan utilizando MSW, que se inicializa tanto en desarrollo como en producción.

La publicación se realiza automáticamente cuando se incorporan cambios a la rama principal `main`.

---

## 🌍 Compatibilidad entre navegadores

La versión publicada se ha comprobado funcionalmente. Para documentar la compatibilidad entre navegadores, se propone la siguiente matriz; sus resultados individuales deben registrarse después de ejecutar cada prueba en el navegador correspondiente.

### Matriz de pruebas

| Navegador | Verificaciones |
|---|---|
| Google Chrome | Navegación, REST, GraphQL y diseño responsive. |
| Microsoft Edge | Navegación, REST, GraphQL y diseño responsive. |
| Mozilla Firefox | Navegación, REST, GraphQL y diseño responsive. |

Se comprobarán especialmente:

- Carga de la página principal.
- Navegación mediante React Router.
- Visualización de destinos.
- Consultas GraphQL.
- Estados de carga.
- Manejo de errores.
- Actualización de datos.
- Compatibilidad visual.

**Estado de la matriz:** pendientes de registrar resultados individuales por navegador. No se atribuyen pruebas a Chrome, Edge o Firefox sin evidencia específica.

---

## 📌 Alcance y limitaciones

El proyecto fue desarrollado con fines académicos.

Por tanto:

- No utiliza una base de datos real.
- Los servicios REST y GraphQL son simulados.
- No realiza reservas reales.
- No procesa pagos.
- No consulta inventarios reales de aerolíneas u hoteles.
- Los precios, fechas y disponibilidades son ficticios.
- Las respuestas simuladas se utilizan exclusivamente para demostrar las integraciones.
- La caché REST utiliza un tiempo de expiración de 60 segundos.
- La caché de Apollo Client se mantiene en memoria.
- No incorpora autenticación de usuarios.

La aplicación permite explorar y comparar alternativas simuladas, pero no constituye una plataforma comercial de reservas.

---

## 📚 Información académica

| Campo | Información |
|---|---|
| Institución | Duoc UC |
| Carrera | Analista Programador |
| Asignatura | Desarrollo Frontend II |
| Código | PFY2202 |
| Experiencia de aprendizaje | 2 |
| Semana | 5 |
| Evaluación | Sumativa |
| Actividad | Integrando nuestro frontend con backend |
| Modalidad | Individual |

---

## 🔗 Repositorio

**Proyecto:** Viajes Shiro  
**GitHub:** https://github.com/PanshoOw/viajes-shiro  
**Aplicación web:** https://panshoow.github.io/viajes-shiro/

---

## 🐶 Viajes Shiro

### Descubre el mundo, vive nuevas historias.

Proyecto académico desarrollado para aplicar conocimientos de React, integración REST, GraphQL, Apollo Client, servicios backend simulados y optimización de consultas.
