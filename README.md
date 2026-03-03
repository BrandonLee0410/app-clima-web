# App del Clima

Aplicación web desarrollada con Node.js, Express y Handlebars que permite consultar el clima de diferentes ciudades mediante el consumo de APIs externas (Mapbox y OpenWeather). La aplicación cuenta con historial de búsquedas y un diseño moderno con gradientes azules.

---

## Características

- **Búsqueda de clima**: Consulta el clima actual de cualquier ciudad
- **Geolocalización**: Conversión de nombres de ciudades a coordenadas mediante Mapbox
- **Datos meteorológicos**: Temperatura, humedad, sensación térmica, temperaturas mínima y máxima
- **Historial de búsquedas**: Guarda las últimas 5 ciudades consultadas con persistencia en archivo JSON
- **Diseño responsivo**: Adaptable a móviles, tablets y escritorio
- **Interfaz moderna**: Gradientes azules, tarjetas blancas con sombras y efectos hover

---

## Tecnologías utilizadas

| Tecnología | Descripción |
|------------|-------------|
| **Node.js** | Entorno de ejecución JavaScript |
| **Express** | Framework web para Node.js |
| **Handlebars (hbs)** | Motor de plantillas para vistas dinámicas |
| **Axios** | Cliente HTTP para peticiones a APIs |
| **dotenv** | Manejo de variables de entorno |
| **Mapbox API** | Geocodificación de ciudades a coordenadas |
| **OpenWeather API** | Obtención de datos meteorológicos |
| **CSS3** | Estilos personalizados con gradientes y animaciones |

---

## Estructura del proyecto
app-clima-web/
├── .env # Variables de entorno (no compartir)
├── .gitignore # Archivos ignorados por Git
├── package.json # Dependencias y scripts
├── README.md # Documentación
├── public/ # Archivos estáticos
│ └── css/
│ └── style.css # Estilos de la aplicación
└── src/
├── app.js # Configuración de Express
├── index.js # Punto de entrada del servidor
├── controllers/
│ └── climaController.js # Lógica de las rutas
├── models/
│ ├── Busquedas.js # Modelo para APIs y persistencia
│ └── historial.json # Almacenamiento del historial
└── views/ # Plantillas Handlebars
├── layouts/
│ └── main.hbs # Layout principal
├── parciales/
│ ├── header.hbs # Encabezado
│ └── footer.hbs # Pie de página
├── index.hbs # Página de inicio
├── clima.hbs # Página de resultados del clima
└── historial.hbs # Página de historial
 
---

## Instalación y configuración

### Requisitos previos

- Node.js (v18 o superior)
- npm (incluido con Node.js)
- Cuentas gratuitas en [Mapbox](https://www.mapbox.com/) y [OpenWeather](https://openweathermap.org/)

### Pasos de instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/app-clima-web.git
   cd app-clima-web

2. **Instalar dependencias**
    npm install

3. **Configurar variables de entorno**
    Crea un archivo .env en la raíz del proyecto:
        PORT=3000
        MAPBOX_TOKEN=tu_token_de_mapbox
        OPENWEATHER_KEY=tu_clave_de_openweather

4. **Iniciar la aplicación**
    # Modo desarrollo (con recarga automática)
        npm run dev
    # Modo producción
        npm start

5. **Abrir en el navegador**
    http://localhost:3000

---
### Obtención de claves API
    Mapbox
    Regístrate en Mapbox
    Ve a tu panel de control → "Tokens"
    Copia tu token público (empieza con pk.ey)

    OpenWeather
    Regístrate en OpenWeather
    Ve a tu panel → "API Keys"
    Genera una nueva clave o usa la predeterminada
    Importante: Activa tu clave mediante el email de confirmación (puede tardar hasta 2 horas)
---
### Uso de la aplicación
    Página principal
        Ingresa el nombre de una ciudad en el formulario
        Haz clic en "Buscar" para ver los resultados
        Usa los botones de ciudades de ejemplo para búsquedas rápidas
    Vista de resultados del clima
        Tarjeta blanca con diseño limpio
        Temperatura actual en grande
        Ícono del clima según la condición
        Sensación térmica, humedad, temperatura mínima y máxima
        Descripción del clima (ej. "cielo despejado")
        Botones para nueva búsqueda o ver historial
    Vista de historial
        Lista interactiva de las últimas 5 ciudades buscadas
        Cada ciudad es un enlace para consultar su clima nuevamente
        Efecto hover que desliza y cambia de color
        Mensaje amigable cuando el historial está vacío
---
### Diseño y componentes
Página principal
    Fondo con gradiente azul (#4facfe → #00f2fe)
    Tarjeta blanca centrada con sombra elegante
    Formulario con campos estilizados
    Botón principal con gradiente y efecto hover
    Botones de ejemplo con efecto de cambio de color

Vista de clima
    Tarjeta blanca para resultados
    Grid de 2 columnas para detalles meteorológicos
    Ícono grande del clima
    Acciones con botones secundarios

Vista de historial
    Lista interactiva con efecto hover
    Diseño de dos columnas (ciudad + flecha)
    Estado vacío con mensaje y fondo gris suave
---
### Endpoints de la API

Ruta	        Método	    Descripción
/GET	        Página      principal
/clima	        POST        Procesa la búsqueda de clima
/historial	    GET	        Muestra el historial
/clima/:ciudad	GET	        Busca clima por nombre de ciudad
---
### Despliegue en Railway
Preparación
    Asegúrate de tener un repositorio en GitHub
    Verifica que package.json tenga el script start
    El archivo .env NO debe subirse a GitHub

Pasos para desplegar
    Ve a Railway.app e inicia sesión con GitHub
    Haz clic en "New Project" → "Deploy from GitHub repo"
    Selecciona tu repositorio
    Railway detectará automáticamente que es un proyecto Node.js
    Agrega las variables de entorno en la sección "Variables":
    MAPBOX_TOKEN
    OPENWEATHER_KEY
    Railway generará automáticamente una URL pública (ej: https://app-clima.up.railway.app)
---
### Comandos útiles

Comando	        Descripción
npm start	    Inicia el servidor en modo producción
npm run dev	    Inicia con nodemon (recarga automática)
npm install	    Instala todas las dependencias
---
### Licencia
Este proyecto fue desarrollado con fines educativos para la Facultad de Ingeniería UPAEP.
---
### Autores
Brandon Limon Perez
David Benitez
Eduardo Balderas
---