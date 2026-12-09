import { Church, MapPin, Utensils } from 'lucide-react'
import { eventConfig } from '../../config/event.config'
import { SectionContainer } from '../common/SectionContainer'
import { OrnamentalDivider } from '../common/OrnamentalDivider'
import { Button } from '../common/Button'
import styles from './EventDetails.module.css'

/** Construye una URL de búsqueda de Google Maps a partir de una dirección real (sin inventar coordenadas). */
function buildGoogleMapsSearchUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

/**
 * Información oficial de la ceremonia y la recepción, con botones que abren
 * Google Maps mediante una búsqueda de la dirección (no coordenadas inventadas).
 */
export function EventDetails() {
  return (
    <SectionContainer id="ceremonia" eyebrow="Celebraremos" title="Ceremonia y recepción">
      <OrnamentalDivider />
      <div className={styles.grid}>
        <article className={styles.card}>
          <span className={styles.cardIcon} aria-hidden="true">
            <Church size={22} />
          </span>
          <h3 className={styles.cardTitle}>Ceremonia</h3>
          <p className={styles.date}>{eventConfig.dateLabel}</p>
          <p className={styles.time}>{eventConfig.timeLabel}</p>
          <p className={styles.place}>{eventConfig.ceremony.name}</p>
          <p className={styles.city}>{eventConfig.ceremony.cityLine}</p>
          <Button
            variant="outline"
            icon={<MapPin size={16} aria-hidden="true" />}
            onClick={() => window.open(buildGoogleMapsSearchUrl(eventConfig.ceremony.address), '_blank', 'noopener,noreferrer')}
          >
            Ver en Google Maps
          </Button>
        </article>

        <article className={styles.card}>
          <span className={styles.cardIcon} aria-hidden="true">
            <Utensils size={22} />
          </span>
          <h3 className={styles.cardTitle}>Recepción</h3>
          <p className={styles.date}>{eventConfig.receptionDescription}</p>
          <p className={styles.place}>{eventConfig.reception.address}</p>
          <p className={styles.city}>{eventConfig.reception.cityLine}</p>
          <Button
            variant="outline"
            icon={<MapPin size={16} aria-hidden="true" />}
            onClick={() => window.open(buildGoogleMapsSearchUrl(eventConfig.reception.address), '_blank', 'noopener,noreferrer')}
          >
            Ver en Google Maps
          </Button>
        </article>
      </div>
    </SectionContainer>
  )
}
