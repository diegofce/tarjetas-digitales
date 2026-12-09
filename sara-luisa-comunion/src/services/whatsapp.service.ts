import { eventConfig } from '../config/event.config'

/** Elimina todo lo que no sea un dígito (wa.me exige el número sin signos ni espacios). */
function toDigitsOnly(phone: string): string {
  return phone.replace(/\D/g, '')
}

/**
 * Construye el enlace oficial de WhatsApp (`wa.me`) para confirmar asistencia.
 *
 * @param guestName Nombre del invitado a incluir en el mensaje. Si no se
 *   provee (enlace sin identificador o invitado no encontrado), se usa un
 *   mensaje genérico sin inventar un nombre.
 */
export function buildWhatsappConfirmationUrl(guestName?: string): string {
  const greeting = guestName ? `Hola, soy ${guestName}.` : 'Hola.'
  const message =
    `${greeting} Quiero confirmar mi asistencia a la ${eventConfig.eventName} de ` +
    `${eventConfig.celebrantsNames.join(' y ')} ${eventConfig.familyName}, el ${eventConfig.dateLabel}.`

  const phoneDigits = toDigitsOnly(eventConfig.whatsappNumber)
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`
}
