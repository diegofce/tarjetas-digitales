# Gestión de invitados y enlaces individuales

## Modelo de datos

Definido en [`src/types/guest.types.ts`](../src/types/guest.types.ts):

```ts
interface Guest {
  id: string                 // identificador corto usado en "?g=<id>"
  name: string                // nombre a mostrar
  honorific?: string           // Sr./Sra./Srta./Joven (determina "Querido"/"Querida")
  personalizedMessage?: string // mensaje específico (opcional)
  maxGuests: number            // personas cubiertas por ESE enlace (titular + acompañantes)
  maxGuestsConfirmed: boolean   // si `maxGuests` fue confirmado por la familia
  notes?: string                // notas internas, solo para el panel admin
  invitationStatus?: 'pendiente' | 'confirmado' | 'declinado' // informativo, no hay persistencia real
}
```

El registro real vive en [`src/data/guests.ts`](../src/data/guests.ts): 21 invitaciones (personas o grupos familiares), construidas a partir de la lista oficial entregada por la familia, con la ortografía corregida. Angie Camila Tulcán conserva su enlace original; se añadieron Daniel López y Jesús Rosales y señora. Dos registros (`Richard Vallejos`) existen porque la familia confirmó que son personas distintas, no un duplicado. Las cantidades de "Claudia Ximena Guevara" (3 personas) y "Óscar Guevara" (4 personas) también fueron confirmadas directamente por la familia; ningún registro queda hoy con `maxGuestsConfirmed: false`.

> **Importante:** `maxGuests` es cuántas personas cubre *ese enlace*, no el total de asistentes del evento. Si en algún momento no se conoce ese número con certeza, debe quedar `maxGuestsConfirmed: false` junto con una nota explicando qué falta confirmar — nunca se debe inventar una cifra.

## Cómo se resuelve un invitado

1. El invitado abre su enlace, p. ej. `https://.../?g=CHA9K2`.
2. [`useGuest`](../src/hooks/useGuest.ts) llama a [`resolveGuestFromSearch`](../src/services/guestResolver.ts) con `location.search`.
3. Resultado posible:
   - `found` → se personaliza el saludo (`CoupleIntro`) y el mensaje de WhatsApp (`RsvpWhatsApp`).
   - `missing-param` → no hay `?g=` en la URL; se muestra la experiencia genérica, sin inventar un nombre.
   - `not-found` → el id no existe en el registro; se muestra un aviso discreto y la experiencia genérica continúa funcionando.
   - `empty-registry` → el registro está vacío (caso defensivo, no debería ocurrir en producción).

## Generar y compartir enlaces

Visita `/?admin=1` (localmente: `http://localhost:5173/?admin=1`). Esta herramienta **no tiene autenticación y es accesible en el sitio publicado**; solo evita construir los enlaces a mano.

Desde ahí puedes:

- Ajustar la **URL base de publicación** (por defecto toma la URL actual del navegador; en producción debe ser la URL real de GitHub Pages, p. ej. `https://usuario.github.io/sara-luisa-comunion/`).
- **Copiar mensaje** para copiar un texto de invitación con su enlace individual (usa la Clipboard API).
- **Exportar CSV** con columnas `id, nombre, maxInvitados, maxConfirmado, enlace`, listo para compartir por WhatsApp uno a uno.

## Advertencia de privacidad (obligatoria)

GitHub Pages no ofrece una base de datos privada. El archivo `src/data/guests.ts` se incluye en el bundle público de JavaScript: cualquier persona que inspeccione el sitio publicado puede ver la lista completa de invitados y sus identificadores. Por eso:

- El identificador (`id`) **no es un mecanismo de seguridad**, solo de personalización.
- No se debe guardar en este archivo ningún dato sensible (teléfonos, direcciones personales, etc.).
- La aplicación no registra ni almacena confirmaciones de asistencia: estas ocurren íntegramente en WhatsApp, fuera de la app.

## Añadir o modificar un invitado

Edita directamente [`src/data/guests.ts`](../src/data/guests.ts) y agrega un objeto `Guest` con un `id` único (6 caracteres alfanuméricos es la convención usada, pero cualquier cadena única sirve). No se necesita reiniciar nada más: el panel `?admin=1` y la resolución `?g=` leen siempre este mismo archivo.
