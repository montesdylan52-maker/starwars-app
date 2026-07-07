# Star Wars Explorer

Aplicación SPA construida con React que consume la API de SWAPI (Star Wars) y JSONPlaceholder para mostrar personajes, planetas, naves, noticias y comentarios relacionados.

Desarrollado por Dylan Montes.

## Stack tecnológico

- React
- React Router para el enrutamiento
- React Query (TanStack Query) para el manejo de datos remotos y caché
- Axios para las peticiones HTTP
- Zod para validación de formularios
- React Hook Form para el manejo de formularios
- Tailwind CSS + DaisyUI para estilos
- React Toastify para notificaciones
- Framer Motion para animaciones
- Context API para estado global de noticias
- LocalStorage para persistencia de comentarios y noticias

## Instalación

```bash
npm install
npm start
```

La app corre en `http://localhost:3000`.

Es necesario un archivo `.env.local` con la variable `REACT_APP_BASE_URL` apuntando a la API de SWAPI (swapi.tech).

## Estructura del proyecto

El proyecto está organizado por features en lugar de por tipo de archivo. Cada entidad principal tiene su propia carpeta con sus componentes, páginas, servicios y hooks relacionados.



## Nivel 1 y 2

Cumplidos según los requisitos originales: listado con React Query, Tailwind, skeletons de carga, búsqueda, vista de detalle con React Router, paginación y formulario de posts validado con Zod.

## Nivel 3

### CRUD completo

Se implementó un sistema de comentarios sobre personajes, planetas y naves, distinto al formulario de posts del Nivel 2.

- Crear, listar, editar y eliminar comentarios.
- Las acciones de creación, edición y eliminación usan Axios contra la API de JSONPlaceholder.
- La validación de los campos (nombre y contenido) se hace con Zod a través de React Hook Form.

Como JSONPlaceholder es una API de pruebas que no persiste los cambios reales, los comentarios se guardan también en localStorage para mantener el estado entre recargas de página. La integración con Axios sigue siendo real y se ejecuta en cada acción; localStorage cumple la función de persistencia que la API mock no ofrece.

### Manejo de errores

- Notificaciones con React Toastify en formularios y acciones de comentarios (éxito y error).
- Estados de error visuales mediante un componente `ErrorAlert` reutilizable cuando falla la carga de datos.
- Estados de carga con skeletons mientras se resuelven las peticiones.

### Integración de segunda API

El proyecto combina dos fuentes de datos:

- SWAPI (swapi.tech) para personajes, planetas y naves.
- JSONPlaceholder para los comentarios.

La relación entre ambas se hace a través del identificador de cada entidad: al ver el detalle de un personaje, planeta o nave, se usa su ID para pedir los comentarios asociados a JSONPlaceholder (parámetro `postId`). Para evitar que un personaje y un planeta con el mismo número de ID compartan comentarios, cada tipo de entidad antepone un prefijo a la clave usada (por ejemplo `planet-1`, `starship-3`).

### Modularización avanzada

El código está organizado por features en lugar de por tipo de archivo. Cada feature agrupa sus propios componentes, páginas, servicios, schemas y hooks. Los elementos compartidos por toda la aplicación (Navbar, Footer, SearchBar, SkeletonCard, ErrorAlert, y el carrusel genérico usado en el home) viven en una carpeta común a nivel raíz.

Se usan hooks personalizados (por ejemplo `useCharacters`) para encapsular la lógica de obtención de datos.

### UI pulida

- Imágenes reales para personajes, planetas y naves, con un ícono de respaldo cuando no hay imagen disponible para un ID determinado.
- Componente de carrusel genérico (`CarruselGenerico`) reutilizado tanto para naves como para planetas en la página de inicio.
- Estilos de hover y foco consistentes en toda la aplicación.

### Animaciones

Implementadas con Framer Motion:

- Aparición escalonada de las tarjetas en los listados.
- Efecto de escala al pasar el mouse sobre tarjetas y botones.
- Transición de opacidad entre páginas al navegar.
- Animación de entrada y salida en los comentarios al crearse o eliminarse.

### Deploy
Aplicación desplegada en: https://starwarsdm.netlify.app

## Notas adicionales

Los comentarios de ejemplo que trae JSONPlaceholder no corresponden temáticamente a Star Wars, ya que es una API de pruebas genérica sin relación con el universo de la saga. La integración técnica (peticiones reales por Axios, relación por ID) es la parte evaluada; el contenido de los comentarios de origen es solo de prueba.