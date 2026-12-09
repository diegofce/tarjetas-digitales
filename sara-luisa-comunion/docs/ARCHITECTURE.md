# Arquitectura

## Visión general

La aplicación es una SPA de una sola pantalla construida con **React 19 + TypeScript + Vite**. No usa un router: la "navegación" entre invitado/administrador se resuelve con parámetros de consulta (`?g=`, `?admin=1`) leídos directamente de `window.location`.

```
src/
├── config/              # Única fuente de verdad: datos del evento, ritmo de animaciones y rutas multimedia
│   ├── event.config.ts
│   ├── animation.config.ts
│   └── media.config.ts
├── types/                # Contratos TypeScript compartidos
│   ├── event.types.ts
│   └── guest.types.ts
├── data/
│   └── guests.ts         # Registro real de invitados (ver docs/GUEST_MANAGEMENT.md)
├── services/              # Lógica pura, sin JSX, fácil de probar con Vitest
│   ├── guestResolver.ts
│   ├── linkGenerator.ts
│   ├── csvExport.ts
│   ├── whatsapp.service.ts
│   ├── soundEffects.ts
│   └── countdown.ts
├── hooks/
│   ├── useGuest.ts        # Resuelve el invitado actual a partir de la URL
│   └── useCountdown.ts     # Cuenta regresiva hacia el evento
├── components/
│   ├── common/            # Button, SectionContainer, OrnamentalDivider, AmbientDecorations
│   ├── cinematic-intro/    # Escena del ángel y las puertas (ver docs/ANIMATIONS.md)
│   ├── invitation/         # Secciones públicas de la invitación (CoupleIntro, PhotoShowcase, EventDetails, Countdown, RsvpWhatsApp, MusicPlayer, FarewellMessage)
│   └── admin/              # Panel local de generación de enlaces
├── App.tsx                 # Composición raíz: decide invitado/admin y orquesta las secciones
└── main.tsx
```

## Principios seguidos

- **Una sola fuente de verdad para los datos del evento**: ningún componente escribe literalmente la fecha, la hora, las direcciones o el número de WhatsApp; todos importan `eventConfig`.
- **Separación de datos, lógica y vista**: los `services/*.ts` no importan React ni JSX. Los componentes de `invitation/` solo consumen esos servicios a través de props o hooks.
- **Componentes pequeños**: cada sección de la invitación (`CoupleIntro`, `EventDetails`, `RsvpWhatsApp`, `MusicPlayer`, `FarewellMessage`) es un archivo independiente con su propio CSS Module.
- **Animación desacoplada de la interfaz**: `AngelSequence` concentra toda la coreografía GSAP; `ChurchScene`, `AngelCharacter`, `GoldenParticles` e `ImpactSparkle` son puramente visuales y solo exponen referencias (`ref`) para que la animación los controle.
- **Sin backend**: no hay base de datos ni API propia. El registro de invitados vive en el bundle del frontend (ver la nota de privacidad en `docs/GUEST_MANAGEMENT.md`); la confirmación de asistencia ocurre fuera de la app, por WhatsApp.

## Flujo de la pantalla principal (`App.tsx`)

1. Si la URL tiene `?admin=1`, se renderiza únicamente `GuestLinkManager` (herramienta administrativa) y nada más.
2. En caso contrario, se resuelve el invitado con `useGuest()` (lee `?g=`).
3. Se muestra `CinematicCover` (que internamente reproduce `AngelSequence`) superpuesta a las secciones de la invitación.
4. Al completarse o saltarse la animación, el usuario pulsa "Abrir invitación" y la cubierta se desvanece, dejando ver el contenido ya personalizado.

## Dependencias y justificación

| Paquete | Uso |
|---|---|
| `react`, `react-dom` | Base de la aplicación. |
| `gsap`, `@gsap/react` | Timeline y `MotionPathPlugin` para la coreografía del ángel y las puertas; `useGSAP` gestiona el ciclo de vida/limpieza en React. |
| `framer-motion` | Reservado para transiciones declarativas simples entre componentes (no se usa para la coreografía principal, que es responsabilidad exclusiva de GSAP, evitando duplicar la misma animación con dos librerías). |
| `lucide-react` | Iconografía (WhatsApp, música, copiar, descargar) sin añadir imágenes. |
| `vitest`, `@testing-library/*`, `jsdom` | Pruebas automatizadas (ver `docs/TESTING.md`). |
| `oxlint` | Lint rápido ya configurado en el proyecto (`.oxlintrc.json`). |

No se añadió ningún paquete de Rive (ver `docs/ANIMATIONS.md`): no hay recurso `.riv` en el repositorio, y agregar esa dependencia sin un recurso que usar sería una dependencia injustificada. Los recursos reales (imágenes y música, ver `media.config.ts`) se sirven como archivos estáticos desde `public/`, sin ningún paquete adicional de procesamiento de medios.
