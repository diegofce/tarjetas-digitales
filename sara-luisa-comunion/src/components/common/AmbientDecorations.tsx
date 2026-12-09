import { useState } from 'react'
import type { CSSProperties } from 'react'
import styles from './AmbientDecorations.module.css'

export interface AmbientDecorationsProps {
  /** Cantidad de mariposas simultáneas (por defecto 3; mantener bajo por rendimiento). */
  butterflyCount?: number
  /** Cantidad de pétalos flotantes simultáneos (por defecto 4). */
  petalCount?: number
  /** Cantidad de destellos/partículas de luz simultáneos (por defecto 6). */
  sparkleCount?: number
  className?: string
}

/**
 * Capa decorativa ambiental (mariposas, pétalos y destellos) para usar
 * detrás de una sección, nunca encima de fotografías o textos legibles.
 *
 * Usa animaciones CSS (`@keyframes`), no GSAP ni una librería de
 * partículas: son elementos puramente decorativos, siempre en bucle, y
 * CSS resuelve ese caso con menor costo de CPU/JS que orquestar docenas
 * de tweens. Las cantidades están deliberadamente acotadas (ver props)
 * para evitar sobrecarga visual y de rendimiento en móviles, y toda la
 * capa se omite por completo si el usuario prefiere menos movimiento.
 */
export function AmbientDecorations({ butterflyCount = 3, petalCount = 4, sparkleCount = 6, className }: AmbientDecorationsProps) {
  const [prefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  if (prefersReducedMotion) return null

  return (
    <div className={[styles.layer, className].filter(Boolean).join(' ')} role="presentation" aria-hidden="true">
      {Array.from({ length: butterflyCount }, (_, index) => (
        <svg
          key={`butterfly-${index}`}
          className={styles.butterfly}
          style={{ '--i': index } as CSSProperties}
          viewBox="0 0 32 24"
          width="22"
          height="17"
        >
          <path d="M16 12 C10 2, 0 2, 2 10 C4 16, 12 14, 16 12 Z" fill="var(--color-dusty-rose)" opacity="0.75" />
          <path d="M16 12 C22 2, 32 2, 30 10 C28 16, 20 14, 16 12 Z" fill="var(--color-soft-gold-light)" opacity="0.75" />
          <line x1="16" y1="8" x2="16" y2="17" stroke="var(--color-text-muted)" strokeWidth="1" strokeLinecap="round" />
        </svg>
      ))}

      {Array.from({ length: petalCount }, (_, index) => (
        <span
          key={`petal-${index}`}
          className={styles.petal}
          style={{ '--i': index } as CSSProperties}
        />
      ))}

      {Array.from({ length: sparkleCount }, (_, index) => (
        <span
          key={`sparkle-${index}`}
          className={styles.sparkle}
          style={{ '--i': index } as CSSProperties}
        />
      ))}
    </div>
  )
}
