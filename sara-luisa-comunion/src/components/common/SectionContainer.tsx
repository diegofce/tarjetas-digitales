import type { ReactNode } from 'react'
import { CornerFlourish } from './CornerFlourish'
import { AmbientDecorations } from './AmbientDecorations'
import styles from './SectionContainer.module.css'

export interface SectionContainerProps {
  id: string
  eyebrow?: string
  title?: ReactNode
  children: ReactNode
  className?: string
  ambientButterflies?: boolean
}

/**
 * Contenedor estándar para cada sección de la invitación (ceremonia,
 * recepción, ubicación, etc.). Centraliza el ancho máximo, el espaciado,
 * el patrón visual de "eyebrow + título" y los motivos florales de
 * esquina (`CornerFlourish`) para mantener coherencia en todo el sitio.
 */
export function SectionContainer({ id, eyebrow, title, children, className, ambientButterflies = true }: SectionContainerProps) {
  return (
    <section id={id} className={[styles.section, className].filter(Boolean).join(' ')} aria-labelledby={title ? `${id}-title` : undefined}>
      {ambientButterflies ? <AmbientDecorations petalCount={0} sparkleCount={0} /> : null}
      <CornerFlourish corner="top-left" className={`${styles.corner} ${styles.cornerTopLeft}`} />
      <CornerFlourish corner="top-right" className={`${styles.corner} ${styles.cornerTopRight}`} />
      <CornerFlourish corner="bottom-left" className={`${styles.corner} ${styles.cornerBottomLeft}`} />
      <CornerFlourish corner="bottom-right" className={`${styles.corner} ${styles.cornerBottomRight}`} />

      <div className={styles.inner}>
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        {title ? (
          <h2 id={`${id}-title`} className={styles.title}>
            {title}
          </h2>
        ) : null}
        {children}
      </div>
    </section>
  )
}
