# Primera Comunión de Sara y Luisa Chacón — Invitación digital

Invitación web interactiva y personalizada para la Primera Comunión de Sara y Luisa Chacón, con una escena cinematográfica inicial (un ángel real que abre las puertas de una iglesia), fotografía real de las protagonistas, cuenta regresiva, enlaces individuales por invitado y confirmación de asistencia por WhatsApp.

## Objetivo del proyecto

Cada invitado recibe un enlace único (`?g=<id>`). Todos abren la misma aplicación, pero cada uno ve su nombre y un mensaje personalizado. No hay backend ni base de datos: toda la configuración vive en el código fuente y la confirmación de asistencia se hace directamente por WhatsApp.

## Tecnologías

- **React 19** + **TypeScript** + **Vite 8**
- **GSAP** (`MotionPathPlugin`, `@gsap/react`) para la coreografía cinematográfica del ángel y las puertas
- **Web Audio API** para los efectos de sonido (sin archivos de audio)
- **Framer Motion** y **lucide-react** disponibles como dependencias de apoyo
- **Vitest** + **Testing Library** para pruebas automatizadas
- **oxlint** para lint

## Requisitos

- Node.js 20 o superior
- npm 10 o superior (incluido con Node)

## Instalación

```bash
npm install
```

## Ejecución local

```bash
npm run dev
```

Abre la URL que imprime la terminal (por defecto **http://localhost:5173/**). Vite asigna el siguiente puerto libre si el 5173 está ocupado; revisa la salida del comando para confirmarlo.

- **Invitación genérica (sin personalizar):** `http://localhost:5173/`
- **Invitación personalizada de un invitado concreto:** agrega `?g=<id>`, por ejemplo `http://localhost:5173/?g=CHA9K2` (los ids reales están en [`src/data/guests.ts`](src/data/guests.ts) o, más cómodo, en el panel de administración de abajo).
- **Panel de administración de enlaces (local, sin autenticación):** `http://localhost:5173/?admin=1`

Al abrir la invitación verás primero la escena del ángel; toca **"Toca para comenzar"** para reproducirla (con sonido) o **"Omitir animación"** para saltarla directamente.

## Otros comandos

| Comando | Qué hace |
|---|---|
| `npm run build` | Typecheck (`tsc -b`) + build de producción con Vite, genera `dist/` |
| `npm run preview` | Sirve `dist/` localmente para revisar el build de producción |
| `npm test` | Ejecuta la suite de Vitest una vez |
| `npm run lint` | Ejecuta oxlint |

## Estructura del proyecto

Ver el detalle completo en [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Resumen:

```
src/
├── config/        # event.config.ts, animation.config.ts, media.config.ts
├── types/          # Contratos TypeScript (Guest, EventConfig, ...)
├── data/            # guests.ts: registro real de invitados
├── services/         # Lógica pura: resolución de invitados, enlaces, CSV, WhatsApp, sonido, cuenta regresiva
├── hooks/              # useGuest, useCountdown
└── components/
    ├── common/          # Button, SectionContainer, OrnamentalDivider, AmbientDecorations
    ├── cinematic-intro/  # Ángel + iglesia + puertas (GSAP)
    ├── invitation/        # Secciones públicas de la invitación (incluye PhotoShowcase, Countdown)
    └── admin/              # Panel de generación de enlaces
```

## Configuración del evento

Toda la información oficial (nombres, fecha, hora, lugares, número de WhatsApp, mensajes) está centralizada en [`src/config/event.config.ts`](src/config/event.config.ts). No se repite en ningún componente: para cambiar cualquier dato del evento, se edita únicamente ese archivo.

## Registro de invitados y generación de enlaces

Ver la guía completa en [`docs/GUEST_MANAGEMENT.md`](docs/GUEST_MANAGEMENT.md). En resumen:

- Los invitados están en [`src/data/guests.ts`](src/data/guests.ts).
- El panel `?admin=1` permite ver, copiar y exportar a CSV el enlace de cada invitado.
- **GitHub Pages no tiene base de datos privada**: el registro de invitados es visible en el bundle publicado. El identificador del enlace es solo para personalización, no es un mecanismo de seguridad.

## Animaciones (ángel, iglesia y puertas)

Ver [`docs/ANIMATIONS.md`](docs/ANIMATIONS.md) para el detalle de la coreografía (ahora con la ilustración real del ángel y la imagen real de la iglesia), mariposas/pétalos ambientales, el estado real de Rive (no integrado: no hay archivo `.riv`) y los efectos de sonido sintetizados con Web Audio API.

## Recursos multimedia reales

Las rutas están centralizadas en [`src/config/media.config.ts`](src/config/media.config.ts):

| Recurso | Archivo | Estado |
|---|---|---|
| Ilustración del ángel | `public/imagenes/angel.png` | Real, buena calidad (PNG transparente) |
| Fondo de la escena de apertura | `public/imagenes/iglesia.jpg` | **Marcador temporal**: clipart de baja resolución (236×236 px), no es la fotografía real del Santuario de Las Lajas. Reemplázalo y pon `churchPhotoIsPlaceholder: false` cuando la familia entregue la foto real. |
| Fotografía de Sara y Luisa | `public/imagenes/foto-sara-y-luisa.jpeg` | Real, se muestra sin alterar (solo recorte circular vía `object-fit`) |
| Música de fondo | `public/musica/una-cancion-para-la-comunion.mp3` | Real, con advertencia de licencia (ver abajo) |

## Configuración de música

El reproductor (`MusicPlayer`) usa el archivo real `public/musica/una-cancion-para-la-comunion.mp3` (ruta centralizada en [`src/config/media.config.ts`](src/config/media.config.ts)). **Advertencia de licencia:** es una canción con autor y copyright explícitos (© 2017 Borkis Music Entertainment, Jorge Luis Bohórquez), no un instrumental genérico; la familia confirmó que la usa para esta invitación personal/no comercial. Si reutilizas este proyecto para otro cliente, **reemplaza este archivo** por una pista con licencia propia (ver `docs/TEMPLATE_REUSE.md`). Si el archivo configurado llegara a faltar, el control se muestra deshabilitado con el mensaje "Música aún no disponible" sin romper el resto de la app.

## Configuración de efectos de sonido

Ver la sección correspondiente en [`docs/ANIMATIONS.md`](docs/ANIMATIONS.md). No requieren ningún archivo: se generan con la Web Audio API y solo se reproducen después de la primera interacción del usuario (restricción de los navegadores).

## Pruebas

```bash
npm test
```

Ver [`docs/TESTING.md`](docs/TESTING.md) para el detalle de qué cubre cada archivo de prueba y qué queda pendiente.

## Build

```bash
npm run build
npm run preview   # para revisar dist/ localmente antes de publicar
```

## Despliegue

Ver la guía completa en [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md). Incluye un flujo de GitHub Actions ya configurado en [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) que construye, prueba y publica en GitHub Pages en cada push a `main`.

## Documentación adicional

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — estructura, principios y dependencias
- [`docs/GUEST_MANAGEMENT.md`](docs/GUEST_MANAGEMENT.md) — modelo de invitados y enlaces
- [`docs/ANIMATIONS.md`](docs/ANIMATIONS.md) — coreografía del ángel, Rive y sonido
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — publicación en GitHub Pages
- [`docs/TESTING.md`](docs/TESTING.md) — pruebas automatizadas
- [`docs/TEMPLATE_REUSE.md`](docs/TEMPLATE_REUSE.md) — cómo reutilizar este proyecto para un nuevo cliente
