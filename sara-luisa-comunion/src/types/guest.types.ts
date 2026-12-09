/**
 * Tipos del sistema de invitaciones personalizadas.
 *
 * El modelo sigue lo definido en la especificación del proyecto:
 * cada invitado o grupo familiar recibe un enlace individual con un
 * identificador (`id`) que se resuelve mediante el parámetro `?g=` de la URL.
 */

/** Estado informativo de una invitación. No implica persistencia ni verificación real. */
export type InvitationStatus = 'pendiente' | 'confirmado' | 'declinado'

/**
 * Representa una invitación individual o familiar.
 *
 * IMPORTANTE: `maxGuests` es el número de personas CUBIERTAS por este
 * enlace (el invitado principal + sus acompañantes), no el número total
 * de asistentes del evento. Cuando no se conoce con certeza, debe quedar
 * marcado explícitamente como pendiente de confirmar (ver `maxGuestsConfirmed`).
 */
export interface Guest {
  /** Identificador corto y único usado en el enlace (`?g=<id>`). No es un mecanismo de seguridad. */
  id: string
  /** Nombre a mostrar en la invitación (persona o grupo familiar). */
  name: string
  /** Tratamiento original de la lista de invitados (Sr, Sra, Srta, Joven), usado para el saludo. */
  honorific?: string
  /** Mensaje personalizado para este invitado. Si no se define, se usa un mensaje genérico. */
  personalizedMessage?: string
  /** Número máximo de personas que cubre este enlace (titular + acompañantes). */
  maxGuests: number
  /**
   * Indica si `maxGuests` fue confirmado por la familia organizadora.
   * Si es `false`, el valor es una estimación provisional (ver `notes`).
   */
  maxGuestsConfirmed: boolean
  /** Notas internas de administración (p. ej. qué falta confirmar). No se muestran al invitado. */
  notes?: string
  /** Estado informativo de la invitación. No proviene de ningún almacenamiento real. */
  invitationStatus?: InvitationStatus
}

/** Resultado de intentar resolver un invitado a partir del parámetro de la URL. */
export type GuestResolution =
  | { kind: 'found'; guest: Guest }
  | { kind: 'missing-param' }
  | { kind: 'not-found'; requestedId: string }
  | { kind: 'empty-registry' }
