import { describe, expect, it } from 'vitest'
import { resolveGuestFromSearch } from './guestResolver'
import { guests } from '../data/guests'

describe('resolveGuestFromSearch', () => {
  it('resuelve un invitado válido a partir del parámetro ?g=', () => {
    const existingGuest = guests[0]
    const result = resolveGuestFromSearch(`?g=${existingGuest.id}`)

    expect(result).toEqual({ kind: 'found', guest: existingGuest })
  })

  it('informa "missing-param" cuando la URL no trae el parámetro g', () => {
    const result = resolveGuestFromSearch('?utm_source=whatsapp')

    expect(result).toEqual({ kind: 'missing-param' })
  })

  it('informa "missing-param" cuando no hay cadena de búsqueda', () => {
    const result = resolveGuestFromSearch('')

    expect(result).toEqual({ kind: 'missing-param' })
  })

  it('informa "not-found" junto con el id solicitado cuando el identificador no existe', () => {
    const result = resolveGuestFromSearch('?g=NO-EXISTE')

    expect(result).toEqual({ kind: 'not-found', requestedId: 'NO-EXISTE' })
  })

  it('no permite ids duplicados en el registro de invitados', () => {
    const ids = guests.map((guest) => guest.id)
    const uniqueIds = new Set(ids)

    expect(uniqueIds.size).toBe(ids.length)
  })
})
