import { guests } from '../data/guests'
import { eventConfig } from '../config/event.config'
import type { GuestResolution } from '../types/guest.types'

/**
 * Resuelve el invitado correspondiente a partir de la cadena de búsqueda
 * (`location.search`) de la URL actual.
 *
 * Contrato:
 * - Si el registro de invitados está vacío, se informa explícitamente
 *   (`empty-registry`) en lugar de lanzar un error.
 * - Si la URL no trae el parámetro configurado (`?g=`), se informa
 *   `missing-param`: la aplicación debe seguir funcionando con una
 *   experiencia genérica, sin inventar un nombre de invitado.
 * - Si el identificador no corresponde a ningún invitado registrado, se
 *   informa `not-found` junto con el id solicitado (útil para depurar
 *   enlaces mal copiados), sin detener la aplicación.
 */
export function resolveGuestFromSearch(search: string): GuestResolution {
  if (guests.length === 0) {
    return { kind: 'empty-registry' }
  }

  const params = new URLSearchParams(search)
  const requestedId = params.get(eventConfig.guestQueryParam)

  if (!requestedId) {
    return { kind: 'missing-param' }
  }

  const guest = guests.find((candidate) => candidate.id === requestedId)

  if (!guest) {
    return { kind: 'not-found', requestedId }
  }

  return { kind: 'found', guest }
}
