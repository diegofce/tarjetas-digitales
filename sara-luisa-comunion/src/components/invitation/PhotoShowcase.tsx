import { mediaConfig } from '../../config/media.config'
import { eventConfig } from '../../config/event.config'
import { SectionContainer } from '../common/SectionContainer'
import { AmbientDecorations } from '../common/AmbientDecorations'
import { FloralWreathAccent } from './FloralWreathAccent'
import styles from './PhotoShowcase.module.css'

/**
 * Sección especial con la fotografía real de Sara y Luisa, en un marco
 * floral delicado. La fotografía se muestra íntegra mediante
 * `object-fit: cover` (sin deformarla, sin filtros que alteren sus
 * rostros); solo se recorta a un marco circular con un borde dorado y una
 * sombra suave.
 *
 * `AmbientDecorations` cubre toda la sección (no solo el área del marco):
 * con un contenedor tan pequeño como el marco, las mariposas apenas
 * tenían espacio para desplazarse antes de quedar recortadas.
 */
export function PhotoShowcase() {
  const [celebrantA, celebrantB] = eventConfig.celebrantsNames

  return (
    <SectionContainer id="sara-y-luisa" className={styles.section} eyebrow="Nuestras protagonistas" ambientButterflies={false}>
      <div className={styles.sectionInner}>
        <AmbientDecorations butterflyCount={3} petalCount={3} sparkleCount={5} className={styles.ambientLayer} />

        <h2 className={styles.names}>
          {celebrantA} y {celebrantB}
        </h2>

        <div className={styles.frame}>
          <img
            src={mediaConfig.couplePhotoSrc}
            alt={`${celebrantA} y ${celebrantB} ${eventConfig.familyName}, vestidas para su Primera Comunión`}
            className={styles.photo}
            loading="lazy"
            width={1254}
            height={1254}
          />
          <FloralWreathAccent className={styles.wreath} />
        </div>

        <p className={styles.caption}>Dos corazones que se preparan, juntas, para recibir a Jesús por primera vez.</p>
      </div>
    </SectionContainer>
  )
}
