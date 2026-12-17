import { guests } from '../data/guests'
import { eventConfig } from '../config/event.config'
import type { Guest } from '../types/guest.types'

export interface GeneratedGuestLink {
  guest: Guest
  url: string
}

/**
 * Construye el enlace individual de un invitado a partir de una URL base.
 *
 * @param guest Invitado para el que se genera el enlace.
 * @param baseUrl URL base de la aplicación publicada (por defecto, la URL
 *   actual del navegador). Debe ajustarse al dominio real de publicación
 *   (p. ej. `https://usuario.github.io/sara-luisa-comunion/`) antes de
 *   compartir enlaces en producción.
 */
export function buildGuestLink(guest: Guest, baseUrl: string = eventConfig.baseUrl): string {
  const url = new URL(baseUrl)
  url.searchParams.set(eventConfig.guestQueryParam, guest.id)
  return url.toString()
}

/** Genera el enlace individual de cada invitado del registro oficial. */
export function generateAllGuestLinks(baseUrl: string = eventConfig.baseUrl): GeneratedGuestLink[] {
  return guests.map((guest) => ({ guest, url: buildGuestLink(guest, baseUrl) }))
}

/** Prepara el texto para compartir junto con el enlace personalizado. */
export function buildGuestMessage(guest: Guest, url: string): string {
  return `Hola, ${guest.honorific ? `${guest.honorific} ` : ''}${guest.name}. Tenemos el honor de invitarte a una ceremonia muy especial. Para conocer los detalles, abre el siguiente enlace:\n${url}`
}

/**
 * Copia un texto al portapapeles usando la Clipboard API.
 * Devuelve `false` en lugar de lanzar una excepción cuando el navegador
 * no concede el permiso (p. ej. contexto no seguro o política restrictiva).
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
