/**
 * Cálculo de la cuenta regresiva hacia el evento.
 *
 * No duplica la fecha/hora: siempre recibe el mismo `ceremonyDateTimeIso`
 * centralizado en `event.config.ts` (que ya incluye el offset `-05:00`
 * de Colombia, país sin horario de verano), por lo que el cálculo es
 * correcto sin importar la zona horaria del dispositivo del invitado.
 */
export interface CountdownBreakdown {
  days: number
  hours: number
  minutes: number
  seconds: number
  /** `true` cuando la fecha objetivo ya pasó (se deja de restar tiempo). */
  isPast: boolean
}

/** Calcula el desglose de tiempo restante hasta `targetIso`, tomando `now` como referencia (por defecto, el momento actual). */
export function computeCountdown(targetIso: string, now: Date = new Date()): CountdownBreakdown {
  const remainingMs = new Date(targetIso).getTime() - now.getTime()

  if (remainingMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  }

  const totalSeconds = Math.floor(remainingMs / 1000)

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isPast: false,
  }
}
