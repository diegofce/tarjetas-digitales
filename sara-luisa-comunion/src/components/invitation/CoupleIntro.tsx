import { eventConfig } from '../../config/event.config'
import { SectionContainer } from '../common/SectionContainer'
import { OrnamentalDivider } from '../common/OrnamentalDivider'
import styles from './CoupleIntro.module.css'

export interface CoupleIntroProps {
  /** Saludo personalizado (p. ej. "Querida María Rodríguez"). Si no se define, se omite. */
  guestGreeting?: string
  /** Número de personas que cubre el enlace del invitado resuelto (titular + acompañantes). */
  guestMaxGuests?: number
}

/**
 * Presentación principal de las protagonistas y el mensaje de bienvenida.
 * Si se provee `guestGreeting` (resuelto vía `?g=`), se muestra antes del
 * mensaje principal como saludo personalizado, junto con el número de
 * personas que cubre esa invitación (`guestMaxGuests`).
 */
export function CoupleIntro({ guestGreeting, guestMaxGuests }: CoupleIntroProps) {
  const [celebrantA, celebrantB] = eventConfig.celebrantsNames

  return (
    <SectionContainer id="invitacion" eyebrow={eventConfig.eventName} title="Sara y Luisa Chacón">
      {guestGreeting ? <p className={styles.greeting}>{guestGreeting}</p> : null}
      {guestMaxGuests ? (
        <p className={styles.guestCount}>
          Esta invitación incluye hasta {guestMaxGuests} {guestMaxGuests === 1 ? 'persona' : 'personas'}.
        </p>
      ) : null}
      <p className={styles.message}>{eventConfig.mainMessage}</p>
      <OrnamentalDivider />
      <p className={styles.celebrants}>
        {celebrantA} &amp; {celebrantB}
      </p>
    </SectionContainer>
  )
}
