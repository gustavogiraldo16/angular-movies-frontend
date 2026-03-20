# MoviesFrontend

MoviesFrontend es una aplicación web frontend desarrollada con Angular 19 que permite gestionar una colección de películas. La aplicación incluye funcionalidades de autenticación de usuarios, listado de películas, creación y edición de películas, y una interfaz de usuario moderna y responsiva.

## Arquitectura y Estructura del Proyecto

La aplicación está construida utilizando Angular 19 con una arquitectura modular y basada en componentes standalone. La estructura del proyecto se organiza de la siguiente manera:

### Estructura Principal
```
src/
├── app/
│   ├── app.component.*          # Componente raíz de la aplicación
│   ├── app.config.ts            # Configuración de la aplicación (standalone)
│   ├── app.routes.ts            # Configuración de rutas principales
│   ├── core/                    # Módulo core con servicios compartidos
│   │   ├── guards/
│   │   │   └── auth.guard.*     # Guardia de autenticación
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.* # Interceptor para añadir tokens de autenticación
│   │   └── services/
│   │       └── auth.service.*   # Servicio de autenticación
│   ├── modules/                 # Módulos funcionales
│   │   ├── auth/                # Módulo de autenticación
│   │   │   ├── auth.routes.ts   # Rutas del módulo auth
│   │   │   └── pages/
│   │   │       ├── login/       # Página de login
│   │   │       └── register/    # Página de registro
│   │   └── movies/              # Módulo de películas
│   │       ├── movies.routes.ts # Rutas del módulo movies
│   │       ├── pages/
│   │       │   ├── movie-form/  # Formulario para crear/editar películas
│   │       │   └── movie-list/  # Listado de películas
│   │       └── services/
│   │           └── movie.service.* # Servicio para operaciones con películas
│   └── shared/                  # Componentes y modelos compartidos
│       ├── components/
│       │   └── navbar/          # Barra de navegación
│       └── models/
│           ├── movie.model.ts   # Modelo de datos para películas
│           └── user.model.ts    # Modelo de datos para usuarios
└── environments/                # Configuraciones de entorno
    ├── environment.ts           # Entorno de desarrollo
    └── environment.development.ts # Entorno de desarrollo específico
```

### Arquitectura Técnica

- **Framework**: Angular 19 (standalone components)
- **Routing**: Lazy loading de módulos para optimización
- **Autenticación**: Guardia de rutas y interceptor HTTP para tokens JWT
- **Estado**: Gestión de estado a través de servicios y observables RxJS
- **HTTP Client**: Angular HttpClient con interceptores
- **Estilos**: SCSS para componentes
- **Testing**: Jasmine + Karma para pruebas unitarias

### Modelos de Datos

#### Movie
```typescript
interface Movie {
  id: string;
  title: string;
  year: number;
  director: string;
  duration: number;
  poster?: string;
  rate?: number;
  genre: string[];
}
```

#### User
```typescript
interface User {
  id?: string;
  username: string;
  password?: string;
}
```

## Dependencias

### Dependencias de Producción
- `@angular/common`: ^19.2.0
- `@angular/compiler`: ^19.2.0
- `@angular/core`: ^19.2.0
- `@angular/forms`: ^19.2.0
- `@angular/platform-browser`: ^19.2.0
- `@angular/platform-browser-dynamic`: ^19.2.0
- `@angular/router`: ^19.2.0
- `rxjs`: ~7.8.0
- `tslib`: ^2.3.0
- `zone.js`: ~0.15.0

### Dependencias de Desarrollo
- `@angular-devkit/build-angular`: ^19.2.5
- `@angular/cli`: ^19.2.5
- `@angular/compiler-cli`: ^19.2.0
- `@types/jasmine`: ~5.1.0
- `jasmine-core`: ~5.6.0
- `karma`: ~6.4.0
- `karma-chrome-launcher`: ~3.2.0
- `karma-coverage`: ~2.2.0
- `karma-jasmine`: ~5.1.0
- `karma-jasmine-html-reporter`: ~2.1.0
- `typescript`: ~5.7.2

## Instalación

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm (viene incluido con Node.js)
- Angular CLI (opcional, pero recomendado)

### Pasos de Instalación

1. **Clona el repositorio**:
   ```bash
   git clone <url-del-repositorio>
   cd movies-frontend
   ```

2. **Instala las dependencias**:
   ```bash
   npm install
   ```

3. **Verifica la instalación**:
   ```bash
   ng version
   ```

## Configuración del Entorno

La aplicación se conecta a un backend API. Por defecto, está configurada para conectarse a `http://localhost:1234/api`.

Para cambiar la URL del API, modifica los archivos en `src/environments/`:

- `environment.ts`: Configuración de producción
- `environment.development.ts`: Configuración de desarrollo

## Ejecutar la Aplicación

### Servidor de Desarrollo
Para iniciar el servidor de desarrollo:

```bash
npm start
# o
ng serve
```

La aplicación estará disponible en `http://localhost:4200/`. El navegador se abrirá automáticamente y la aplicación se recargará automáticamente al hacer cambios en los archivos fuente.

### Construir para Producción
Para construir la aplicación para producción:

```bash
npm run build
# o
ng build
```

Los archivos de construcción se almacenarán en el directorio `dist/`.

### Construir en Modo Watch
Para construir en modo watch (desarrollo):

```bash
npm run watch
# o
ng build --watch --configuration development
```

## Pruebas

### Ejecutar Pruebas Unitarias
```bash
npm test
# o
ng test
```

Las pruebas se ejecutan con Karma y Jasmine. Los resultados se muestran en el navegador.

### Ejecutar Pruebas de Cobertura
```bash
ng test --code-coverage
```

## Funcionalidades Principales

- **Autenticación**: Login y registro de usuarios
- **Gestión de Películas**: Listar, crear, editar y eliminar películas
- **Interfaz Responsiva**: Diseño adaptativo para diferentes dispositivos
- **Protección de Rutas**: Acceso restringido a ciertas secciones sin autenticación
- **Interfaz Moderna**: Utilizando Angular Material o componentes personalizados

## API Backend

La aplicación espera un backend que proporcione los siguientes endpoints:

- `POST /api/auth/login` - Autenticación de usuario
- `POST /api/auth/register` - Registro de usuario
- `GET /api/movies` - Obtener lista de películas
- `POST /api/movies` - Crear nueva película
- `PUT /api/movies/:id` - Actualizar película
- `DELETE /api/movies/:id` - Eliminar película

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Añade nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.
