import { describe, expect, it } from 'vitest'
import { computeCountdown } from './countdown'

describe('computeCountdown', () => {
  it('calcula correctamente días, horas, minutos y segundos restantes', () => {
    const now = new Date('2026-12-18T10:00:00-05:00')
    const result = computeCountdown('2026-12-20T10:00:00-05:00', now)

    expect(result).toEqual({ days: 2, hours: 0, minutes: 0, seconds: 0, isPast: false })
  })

  it('es independiente de la zona horaria del dispositivo (compara instantes UTC reales)', () => {
    // "Ahora" expresado en un offset distinto (UTC) pero el mismo instante.
    const now = new Date('2026-12-18T15:00:00Z') // equivale a 10:00 a.m. en Colombia (UTC-5)
    const result = computeCountdown('2026-12-20T10:00:00-05:00', now)

    expect(result).toEqual({ days: 2, hours: 0, minutes: 0, seconds: 0, isPast: false })
  })

  it('marca isPast cuando la fecha objetivo ya ocurrió', () => {
    const now = new Date('2026-12-21T00:00:00-05:00')
    const result = computeCountdown('2026-12-20T10:00:00-05:00', now)

    expect(result.isPast).toBe(true)
    expect(result).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true })
  })
})
