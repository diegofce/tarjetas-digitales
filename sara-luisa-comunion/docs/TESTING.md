# Pruebas automatizadas

## Herramientas

- **Vitest** como test runner (ya estaba en `devDependencies`; se agregó la configuración en `vite.config.ts` y el script `npm test`, que no existían).
- **jsdom** como entorno DOM.
- **@testing-library/react** y **@testing-library/jest-dom** disponibles para pruebas de componentes (instalados previamente; `src/test/setup.ts` registra los matchers de `jest-dom`).

## Cómo ejecutarlas

```bash
npm test          # ejecuta toda la suite una vez (vitest run)
npx vitest         # modo watch, útil durante el desarrollo
```

## Qué se prueba hoy

| Archivo | Qué cubre |
|---|---|
| `src/services/guestResolver.test.ts` | Resolución de un invitado válido, ausencia del parámetro `?g=`, identificador inexistente, y que no haya ids duplicados en el registro. |
| `src/services/linkGenerator.test.ts` | Construcción correcta del enlace individual (incluye preservar otros parámetros de la URL base) y que `generateAllGuestLinks` genere exactamente un enlace único por invitado. |
| `src/services/whatsapp.service.test.ts` | Número oficial de WhatsApp en el enlace, codificación del mensaje para URL, inclusión del nombre real del invitado, y que **no se invente un nombre** cuando no hay invitado resuelto. |

Estas pruebas cubren los puntos 1, 2, 3, 4, 6 y 7 de la lista de pruebas requerida por la especificación (resolución de invitados, identificadores válidos/ inexistentes, enlaces sin identificador, generación de enlaces y codificación del mensaje de WhatsApp).

Deliberadamente **no** se agregaron pruebas que solo repitan constantes de `event.config.ts` (fecha, dirección, etc.): no aportan valor, ya que fallarían únicamente si alguien edita ese archivo a mano, cosa que ya es visible en el propio diff.

## Pendiente (no implementado en esta iteración)

- Pruebas de componentes con React Testing Library (botones principales, estados del reproductor, accesibilidad básica) — la infraestructura (`jsdom`, `@testing-library/*`) ya está lista para añadirlas.
- Pruebas end-to-end con Playwright (apertura de la experiencia, secuencia de animación, personalización, enlaces) — no hay configuración de Playwright en el repositorio todavía.

## Verificación ejecutada en cada fase de este proyecto

Antes de dar por terminada cualquier fase se corrió, en este orden:

```bash
npx tsc -b --force   # typecheck estricto
npm test              # vitest run
npx vite build          # build de producción
npx oxlint                # lint
```

Los cuatro deben terminar sin errores.
