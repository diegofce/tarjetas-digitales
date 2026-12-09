import styles from './OrnamentalDivider.module.css'

/**
 * Separador ornamental ligero (línea + destello dorado) usado entre
 * secciones para evitar bordes rectos genéricos, sin recurrir a emojis.
 */
export function OrnamentalDivider() {
  return (
    <div className={styles.divider} role="presentation" aria-hidden="true">
      <span className={styles.line} />
      <svg className={styles.spark} viewBox="0 0 24 24" width="18" height="18">
        <path
          d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z"
          fill="currentColor"
        />
      </svg>
      <span className={styles.line} />
    </div>
  )
}
