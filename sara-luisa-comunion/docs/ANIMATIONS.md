# Animaciones: el ángel y la iglesia

## Estado real (léase antes de asumir nada)

- La coreografía está **implementada y funcionando** con **GSAP** (`MotionPathPlugin` + `useGSAP`) sobre recursos **reales**, a pantalla completa.
- **El ángel es la ilustración PNG real** `public/imagenes/angel.png` (360×360, con transparencia), no una figura dibujada con círculos/óvalos. Al ser una imagen aplanada (sin capas de alas separadas), el "aleteo" se simula con un balanceo sutil de escala/rotación sobre la imagen completa.
- **El fondo de la escena de apertura es la fotografía real del Santuario de Las Lajas** (`public/imagenes/foto-las-lajas.jpeg`, provista por la familia), a pantalla completa, sin ningún fondo de color alrededor (`mediaConfig.churchPhotoIsPlaceholder = false`).
- **No se dibuja ninguna puerta encima de la foto.** Hubo una versión anterior con dos rectángulos madera/dorado simulando las hojas de la puerta; se quitó porque quedaba desalineada con la fotografía real en distintos tamaños de pantalla. Ahora se usan **las puertas que ya aparecen en la propia fotografía**; la coreografía solo agrega un pequeño destello de impacto (`ImpactSparkle`) en ese punto.
- **Rive NO está integrado.** No existe ningún archivo `.riv` en el repositorio. Más abajo se documenta el contrato para reemplazarlo en el futuro.
- Los efectos de sonido (aleteo, campanillas, destello) están sintetizados en tiempo real con la Web Audio API — no existen archivos de audio para ellos.
- La **música de fondo sí está incluida, funciona y se reproduce automáticamente** en el mismo gesto de "Toca para comenzar" (ver `docs/ARCHITECTURE.md` y el `README.md` para la advertencia de licencia).

## Componentes y responsabilidades

| Componente | Responsabilidad |
|---|---|
| `ChurchScene` | Fondo de la escena: la fotografía real (`mediaConfig.churchPhotoSrc`) cubriendo todo el `viewBox` + una superposición de color para legibilidad. |
| `AngelCharacter` | El ángel: un `<image>` SVG apuntando a `angel.png`, con un filtro `feDropShadow` dorado. Solo visual. |
| `GoldenParticles` | N círculos ocultos que `AngelSequence` anima como rastro. |
| `ImpactSparkle` | Un pequeño destello en forma de estrella de 4 puntas que marca el instante de llegada a la puerta, justo antes del destello de pantalla completa. Solo visual. |
| `AngelSequence` | **Única** responsable de la coreografía: construye el `gsap.timeline()`, mueve el ángel por una trayectoria curva (bezier) con `MotionPathPlugin`, simula el aleteo, escalona las partículas, dispara el destello de impacto y el destello de pantalla completa. |
| `CinematicCover` | Envuelve `AngelSequence` y `AmbientDecorations`; al terminar la secuencia (o saltarla) muestra el título brevemente y revela la invitación **sola, sin un segundo botón**. |
| `AmbientDecorations` | Mariposas/pétalos/destellos ambientales en CSS puro (ver más abajo). |

Esta separación cumple el requisito de que "la lógica de animación debe estar desacoplada de la interfaz": si mañana se reemplaza el ángel PNG por uno con Rive, solo cambia `AngelCharacter` (y los tweens de `AngelSequence` que lo controlan); `ChurchScene` no se toca.

## La coreografía, paso a paso

1. **Gesto único obligatorio** ("Toca para comenzar"): el usuario debe tocar/clicar antes de que arranque cualquier animación o sonido. Ese mismo clic también dispara la reproducción automática de la música de fondo (`onStart`, ver `useBackgroundMusic`) — los navegadores exigen una interacción real para permitir audio, así que todo se encadena a ese único gesto. No hay un segundo botón: al terminar la coreografía, la invitación se revela sola.
2. **Aparición**: el ángel aparece con `opacity`/`scale` (`back.out`).
3. **Vuelo**: `motionPath` mueve el grupo del ángel a lo largo de una curva bezier (`FLIGHT_PATH`) con `autoRotate: true`, produciendo un giro natural al seguir la curvatura. En paralelo, un tween de `rotate`/`scaleY` en bucle simula el aleteo (aproximación deliberada: `angel.png` es una imagen aplanada, sin alas como capas independientes).
4. **Rastro de partículas**: cada partícula recorre la misma trayectoria con un retraso escalonado y se desvanece, simulando una estela dorada.
5. **Llegada**: el ángel llega a la puerta real de la fotografía, el balanceo se detiene y aparece el pequeño destello de impacto (`ImpactSparkle`).
6. **Destello de pantalla completa**: un `<div>` HTML (no SVG, para garantizar que cubra el 100% del viewport sin importar el recorte del `preserveAspectRatio` del SVG) hace un "flash cut" rápido (~0.5 s), bajo el cual la fotografía se desvanece.
7. **Revelación**: el título ("Un día de fe, amor y bendiciones" / "Primera Comunión" / nombres / fecha) aparece con una transición CSS y, tras `animationConfig.reveal.autoAdvanceDelay` (5 s), la invitación se revela automáticamente.

Todos los tiempos están centralizados en [`src/config/animation.config.ts`](../src/config/animation.config.ts); todas las rutas de imágenes/música en [`src/config/media.config.ts`](../src/config/media.config.ts).

### Por qué la fotografía se ancla por abajo (`xMidYMax`)

El `<svg>` raíz usa `viewBox="0 0 500 750"` con `preserveAspectRatio="xMidYMax slice"`. Las puertas reales de la fotografía están en la parte inferior de la composición (no en el centro); anclar la Y al máximo (`YMax`) garantiza que, sin importar la proporción de la pantalla (muy ancha en escritorio, muy alta en un móvil), el recorte siempre ocurra por arriba (cielo/torres) y la puerta —el punto donde ocurre la narrativa— se mantenga siempre visible.

## Mariposas, pétalos y destellos ambientales (`AmbientDecorations`)

Implementados con **animaciones CSS (`@keyframes`)**, no con GSAP ni una librería de partículas adicional.

- Mariposas: SVG propio de dos alas (no un emoji, no un dibujo infantil), flotando con una trayectoria ligeramente curva.
- Pétalos: pequeños rombos redondeados que caen y oscilan lentamente.
- Destellos: puntos dorados que titilan (`opacity`/`scale`).
- **Importante:** el contenedor de `AmbientDecorations` debe ser lo bastante grande como para que la trayectoria de vuelo (hasta ~92 px de desplazamiento) quepa sin quedar recortada por su propio `overflow: hidden` ni tapada por elementos con mayor `z-index` (como ocurría antes en `PhotoShowcase`, donde el contenedor era del tamaño del marco de la foto); por eso ahí cubre toda la sección, no solo el marco.
- Cantidades acotadas por defecto para no sobrecargar ni distraer de los textos o la fotografía.
- Las secciones de la invitación incorporan mariposas; la sección de la fotografía conserva su capa ambiental propia.
- Se omiten completamente si el usuario tiene activado `prefers-reduced-motion: reduce`.

## Accesibilidad y control del usuario

- **`prefers-reduced-motion: reduce`**: la secuencia cinematográfica y `AmbientDecorations` se omiten automáticamente.
- **"Omitir animación"**: botón siempre disponible para saltar la coreografía manualmente (lleva al mismo título breve + revelación automática).

## Efectos de sonido (`src/services/soundEffects.ts`)

Sintetizados en tiempo real con la **Web Audio API** (osciladores + envolvente de ganancia); no hay archivos de audio para el aleteo, las campanillas ni el destello.

- **Nunca se reproduce sonido antes de una interacción del usuario**: el `AudioContext` se crea de forma perezosa tras el primer `pointerdown`/`keydown` (en la práctica, el botón "Toca para comenzar").
- Volúmenes moderados (ganancia pico ≈ 0.05–0.09) con ataque/caída suaves.
- Sincronizados con la línea de tiempo de GSAP mediante `timeline.call(...)`.

## Contrato para una futura integración con Rive

Si en el futuro se dispone de un archivo `.riv` real:

1. Crear `AngelCharacterRive.tsx` que renderice el archivo con `@rive-app/react-canvas` (instalar la dependencia en ese momento, no antes) y exponga una API equivalente (disparar "aparecer", "aletear", "gesto final") en vez de un `<image>` estático.
2. En `AngelSequence`, sustituir el tween de balanceo/flutter por llamadas al *state machine* de Rive (`rive.setInputState(...)`) en los mismos puntos de la línea de tiempo, conservando `motionPath` para la posición/trayectoria.
3. `ChurchScene` y la lógica de sonido no cambian.

No se afirmó en ningún momento que exista una animación Rive terminada: esta sección es únicamente el contrato de reemplazo.

## Elementos SVG decorativos del resto del proyecto

Más allá de la escena de apertura, el resto de la invitación usa SVG propio para mantener una estética coherente y profesional:

- **`CornerFlourish`**: motivo floral de esquina, integrado automáticamente en `SectionContainer` (una sola forma rotada 0°/90°/180°/270°), presente en todas las secciones.
- **`OrnamentalDivider`**: separador con destello de 4 puntas, usado bajo los títulos de varias secciones.
- **`FloralWreathAccent`**: acento floral simétrico en la base del marco de la fotografía de Sara y Luisa.
- Iconos de **lucide-react** (también SVG) para Ceremonia/Recepción, WhatsApp, música, copiar/exportar, etc., en vez de texto plano o imágenes rasterizadas.
