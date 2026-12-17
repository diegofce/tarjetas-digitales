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
 * Información oficial de la ceremonia y la recepción, con enlaces a Google Maps.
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
          <p className={styles.place}>{eventConfig.reception.name}</p>
          <svg className={styles.receptionOrnament} viewBox="0 0 120 32" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 25 C30 25 36 10 54 16 M108 25 C90 25 84 10 66 16" />
              <path d="M28 22 C25 15 27 12 28 12 C32 15 33 18 32 20 M42 16 C39 10 41 7 42 7 C46 10 46 13 46 15" />
              <path d="M92 22 C95 15 93 12 92 12 C88 15 87 18 88 20 M78 16 C81 10 79 7 78 7 C74 10 74 13 74 15" />
              <path d="M60 7 C57 11 55 14 60 17 C65 14 63 11 60 7 Z" />
              <path d="M60 17 L60 23 M56 21 L60 23 L64 21" />
            </g>
            <circle cx="60" cy="27" r="1.5" fill="currentColor" />
          </svg>
          <Button
            variant="outline"
            icon={<MapPin size={16} aria-hidden="true" />}
            onClick={() => window.open(eventConfig.reception.mapsUrl, '_blank', 'noopener,noreferrer')}
          >
            Ver en Google Maps
          </Button>
        </article>
      </div>
    </SectionContainer>
  )
}
