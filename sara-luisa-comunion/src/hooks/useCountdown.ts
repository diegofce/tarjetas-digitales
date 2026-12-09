import { useEffect, useState } from 'react'
import { computeCountdown, type CountdownBreakdown } from '../services/countdown'

/** Recalcula la cuenta regresiva hacia `targetIso` cada segundo mientras el componente esté montado. */
export function useCountdown(targetIso: string): CountdownBreakdown {
  const [snapshot, setSnapshot] = useState(() => computeCountdown(targetIso))

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSnapshot(computeCountdown(targetIso))
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [targetIso])

  return snapshot
}
