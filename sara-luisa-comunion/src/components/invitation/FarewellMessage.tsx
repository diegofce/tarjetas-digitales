import { eventConfig } from '../../config/event.config'
import { SectionContainer } from '../common/SectionContainer'
import { OrnamentalDivider } from '../common/OrnamentalDivider'
import styles from './FarewellMessage.module.css'

/** Sección de cierre de la invitación: mensaje de despedida y firma. */
export function FarewellMessage() {
  return (
    <SectionContainer id="despedida" className={styles.section}>
      <OrnamentalDivider />
      <p className={styles.message}>{eventConfig.farewellMessage}</p>
      <p className={styles.signature}>Con cariño,</p>
      <p className={styles.names}>
        {eventConfig.celebrantsNames.join(' y ')} {eventConfig.familyName}
      </p>
      <OrnamentalDivider />
    </SectionContainer>
  )
}
