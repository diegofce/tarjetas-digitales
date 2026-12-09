import { describe, expect, it } from 'vitest'
import { buildWhatsappConfirmationUrl } from './whatsapp.service'
import { eventConfig } from '../config/event.config'

describe('buildWhatsappConfirmationUrl', () => {
  it('usa el número oficial de WhatsApp sin signos ni espacios', () => {
    const url = buildWhatsappConfirmationUrl('María Rodríguez')

    expect(url.startsWith('https://wa.me/573163817361?text=')).toBe(true)
  })

  it('incluye el nombre real del invitado correctamente codificado para URL', () => {
    const url = buildWhatsappConfirmationUrl('María Rodríguez')
    const decodedMessage = decodeURIComponent(url.split('?text=')[1])

    expect(decodedMessage).toContain('María Rodríguez')
    expect(decodedMessage).toContain(eventConfig.dateLabel)
    expect(decodedMessage).toContain(eventConfig.familyName)
  })

  it('no inventa un nombre cuando no hay invitado resuelto', () => {
    const url = buildWhatsappConfirmationUrl(undefined)
    const decodedMessage = decodeURIComponent(url.split('?text=')[1])

    expect(decodedMessage.startsWith('Hola.')).toBe(true)
    expect(decodedMessage).not.toContain('soy ')
  })
})
