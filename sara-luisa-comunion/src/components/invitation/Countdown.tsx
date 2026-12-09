import { eventConfig } from '../../config/event.config'
import { useCountdown } from '../../hooks/useCountdown'
import { SectionContainer } from '../common/SectionContainer'
import { OrnamentalDivider } from '../common/OrnamentalDivider'
import styles from './Countdown.module.css'

const UNIT_LABELS = [
  { key: 'days', label: 'Días' },
  { key: 'hours', label: 'Horas' },
  { key: 'minutes', label: 'Min' },
  { key: 'seconds', label: 'Seg' },
] as const

/** Cuenta regresiva hacia la ceremonia, recalculada cada segundo a partir de `eventConfig.ceremonyDateTimeIso`. */
export function Countdown() {
  const countdown = useCountdown(eventConfig.ceremonyDateTimeIso)

  return (
    <SectionContainer id="cuenta-regresiva" eyebrow="Falta poco" title="Cuenta regresiva">
      <OrnamentalDivider />
      {countdown.isPast ? (
        <p className={styles.pastMessage}>¡Hoy celebramos este día tan especial!</p>
      ) : (
        <div className={styles.grid}>
          {UNIT_LABELS.map(({ key, label }) => (
            <div key={key} className={styles.unit}>
              <span className={styles.value}>{String(countdown[key]).padStart(2, '0')}</span>
              <span className={styles.label}>{label}</span>
            </div>
          ))}
        </div>
      )}
    </SectionContainer>
  )
}
