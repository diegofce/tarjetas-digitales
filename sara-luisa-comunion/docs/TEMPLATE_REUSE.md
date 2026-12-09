# Reutilizar este proyecto como plantilla comercial

Esta invitación se diseñó para que personalizar un nuevo evento consista,
principalmente, en **editar archivos de configuración y reemplazar
recursos multimedia** — no en tocar componentes ni la lógica de
animación.

## Mapa de configuración (dónde cambiar cada cosa)

| Qué quieres cambiar | Archivo |
|---|---|
| Nombres, fecha, hora, lugar, dirección, WhatsApp, mensajes | [`src/config/event.config.ts`](../src/config/event.config.ts) |
| Rutas de fotografías, ilustración del ángel y música | [`src/config/media.config.ts`](../src/config/media.config.ts) |
| Paleta de colores y tipografías | [`src/styles/tokens.css`](../src/styles/tokens.css) (en esta arquitectura, los *design tokens* en CSS cumplen el rol de un "theme.config"; no se duplican en un archivo TypeScript aparte para evitar dos fuentes de verdad) |
| Tiempos/cantidades de la animación (duraciones, partículas) | [`src/config/animation.config.ts`](../src/config/animation.config.ts) |
| Lista de invitados y enlaces | [`src/data/guests.ts`](../src/data/guests.ts) (ver `docs/GUEST_MANAGEMENT.md`) |

Ningún componente (`components/**`) debería necesitar cambios para un
nuevo cliente. Si en algún momento te encuentras editando un componente
solo para cambiar un dato (un nombre, un color, una ruta), es señal de
que ese dato debería moverse a uno de los archivos de la tabla anterior.

## Procedimiento para un nuevo cliente

1. **Recursos multimedia**: reemplaza los archivos en `public/imagenes/`
   y `public/musica/` por los del nuevo evento (fotografía de los
   protagonistas, fotografía del lugar de la ceremonia, ilustración de
   personaje si aplica, música). Usa nombres de archivo en minúsculas,
   sin espacios ni tildes (evita problemas de codificación de URL).
2. Actualiza **`media.config.ts`** con las nuevas rutas y, si la foto del
   lugar de la ceremonia es de buena resolución, pon
   `churchPhotoIsPlaceholder: false`.
3. Actualiza **`event.config.ts`** con los datos oficiales del nuevo
   evento. Presta especial atención a `ceremonyDateTimeIso`: debe incluir
   el offset UTC correcto del país del evento (Colombia es `-05:00` todo
   el año; otros países pueden tener horario de verano).
4. Si cambia la paleta/tipografía deseada, ajusta las variables en
   **`src/styles/tokens.css`** (y los enlaces de Google Fonts en
   `index.html` si cambian las familias tipográficas).
5. Reemplaza **`src/data/guests.ts`** con el registro de invitados real
   del nuevo cliente (ver `docs/GUEST_MANAGEMENT.md` para el formato y
   las reglas sobre `maxGuests`).
6. Actualiza el título, la descripción y el `base` de
   **`index.html`**/**`vite.config.ts`** (el nombre del repositorio de
   GitHub Pages del nuevo cliente).
7. Ejecuta `npm test && npm run build` antes de entregar/publicar.

## Advertencias sobre datos personales (muy importante)

Este proyecto se publica típicamente en un **repositorio público** y en
**GitHub Pages sin backend**. Eso significa que, para cada cliente:

- La fotografía de los protagonistas, su nombre completo y la lista de
  invitados (incluido el archivo `guests.ts`) quedan accesibles para
  cualquiera que inspeccione el repositorio o el sitio publicado.
- **No subas** números de teléfono personales de invitados, direcciones
  domiciliarias privadas (distintas de la dirección pública del evento),
  ni ningún dato que la familia no quiera hacer público.
- Si el cliente no acepta este nivel de exposición, la alternativa es
  usar un **repositorio privado** y un proveedor de hosting que soporte
  control de acceso, en vez de GitHub Pages público — eso está fuera del
  alcance de esta plantilla tal como está hoy.
- Revisa siempre la licencia de la música y de cualquier ilustración que
  entregue cada cliente (ver la advertencia de licencia en
  `media.config.ts`): un archivo con copyright de terceros no debe
  reutilizarse de un cliente a otro.
