import { describe, expect, it } from 'vitest'
import { buildGuestLink, generateAllGuestLinks } from './linkGenerator'
import { guests } from '../data/guests'
import { eventConfig } from '../config/event.config'

describe('buildGuestLink', () => {
  it('agrega el identificador del invitado como parámetro de consulta sobre la URL base', () => {
    const guest = guests[0]
    const link = buildGuestLink(guest, 'https://usuario.github.io/sara-luisa-comunion/')

    expect(link).toBe(`https://usuario.github.io/sara-luisa-comunion/?${eventConfig.guestQueryParam}=${guest.id}`)
  })

  it('conserva otros parámetros existentes en la URL base', () => {
    const guest = guests[1]
    const link = buildGuestLink(guest, 'https://usuario.github.io/sara-luisa-comunion/?utm_source=whatsapp')

    const url = new URL(link)
    expect(url.searchParams.get('utm_source')).toBe('whatsapp')
    expect(url.searchParams.get(eventConfig.guestQueryParam)).toBe(guest.id)
  })
})

describe('generateAllGuestLinks', () => {
  it('genera exactamente un enlace por cada invitado del registro', () => {
    const links = generateAllGuestLinks('https://usuario.github.io/sara-luisa-comunion/')

    expect(links).toHaveLength(guests.length)
    expect(new Set(links.map((entry) => entry.url)).size).toBe(guests.length)
  })
})
