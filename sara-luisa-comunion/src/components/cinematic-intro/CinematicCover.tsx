import { useEffect, useState } from 'react'
import { eventConfig } from '../../config/event.config'
import { animationConfig } from '../../config/animation.config'
import { AngelSequence } from './AngelSequence'
import { AmbientDecorations } from '../common/AmbientDecorations'
import styles from './CinematicCover.module.css'

export interface CinematicCoverProps {
  /** Se invoca cuando debe revelarse la invitación (automático, sin botón adicional). */
  onReveal: () => void
  /** Indica si la cubierta ya fue revelada (aplica la transición de salida). */
  revealed: boolean
  /** Se invoca en el único gesto de inicio ("Toca para comenzar"), p. ej. para arrancar la música. */
  onStart?: () => void
}

/**
 * Portada inicial de la experiencia: reproduce la coreografía del ángel y
 * las puertas (`AngelSequence`) a pantalla completa. Hay un único punto de
 * interacción ("Toca para comenzar" / "Omitir animación" dentro de
 * `AngelSequence`); al terminar la coreografía se muestra el título
 * brevemente y la invitación se revela sola, sin un segundo botón.
 */
export function CinematicCover({ onReveal, revealed, onStart }: CinematicCoverProps) {
  const [celebrantA, celebrantB] = eventConfig.celebrantsNames
  const [isSequenceComplete, setIsSequenceComplete] = useState(false)

  useEffect(() => {
    if (!isSequenceComplete) return undefined

    const timeoutId = window.setTimeout(onReveal, animationConfig.reveal.autoAdvanceDelay * 1000)
    return () => window.clearTimeout(timeoutId)
  }, [isSequenceComplete, onReveal])

  return (
    <div className={`${styles.cover} ${revealed ? styles.revealed : ''}`} aria-hidden={revealed}>
      <AngelSequence onSequenceComplete={() => setIsSequenceComplete(true)} onStart={onStart} />
      <AmbientDecorations butterflyCount={4} petalCount={4} sparkleCount={6} />

      <div className={`${styles.text} ${isSequenceComplete ? styles.textVisible : ''}`}>
        <p className={styles.eyebrow}>Un día de fe, amor y bendiciones</p>
        <h1 className={styles.title}>Primera Comunión</h1>
        <p className={styles.names}>
          {celebrantA} &amp; {celebrantB} {eventConfig.familyName}
        </p>
        <p className={styles.date}>{eventConfig.dateLabel}</p>
      </div>
    </div>
  )
}
