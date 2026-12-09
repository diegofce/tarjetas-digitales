import { useMemo } from 'react'
import { resolveGuestFromSearch } from '../services/guestResolver'
import type { GuestResolution } from '../types/guest.types'

/**
 * Resuelve el invitado actual a partir de `window.location.search`.
 *
 * Se calcula una sola vez por carga de página (la app es una SPA de una
 * sola pantalla y no cambia el parámetro `?g=` en tiempo de ejecución).
 */
export function useGuest(): GuestResolution {
  return useMemo(() => resolveGuestFromSearch(window.location.search), [])
}
