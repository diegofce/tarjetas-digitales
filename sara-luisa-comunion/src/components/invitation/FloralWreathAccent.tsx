export interface FloralWreathAccentProps {
  className?: string
}

/**
 * Pequeño acento floral (dos ramas simétricas con hojas y flores) para la
 * base del marco de la fotografía, evocando un "marco floral delicado"
 * sin sobrecargar la composición ni tapar los rostros.
 */
export function FloralWreathAccent({ className }: FloralWreathAccentProps) {
  return (
    <svg className={className} viewBox="0 0 220 70" role="presentation" aria-hidden="true">
      <g fill="none" stroke="var(--color-sage-green)" strokeWidth="2" strokeLinecap="round" opacity="0.75">
        <path d="M110 10 C90 20 70 18 58 32 C48 44 50 56 60 62" />
        <path d="M110 10 C130 20 150 18 162 32 C172 44 170 56 160 62" />
      </g>
      <g fill="var(--color-dusty-rose)" opacity="0.85">
        <circle cx="58" cy="32" r="6" />
        <circle cx="60" cy="62" r="5" />
        <circle cx="162" cy="32" r="6" />
        <circle cx="160" cy="62" r="5" />
      </g>
      <g fill="var(--color-soft-gold-light)">
        <circle cx="58" cy="32" r="2.4" />
        <circle cx="60" cy="62" r="2" />
        <circle cx="162" cy="32" r="2.4" />
        <circle cx="160" cy="62" r="2" />
        <circle cx="110" cy="10" r="3" />
      </g>
      <g fill="var(--color-sage-green)" opacity="0.75">
        <ellipse cx="82" cy="20" rx="7" ry="3.2" transform="rotate(-30 82 20)" />
        <ellipse cx="138" cy="20" rx="7" ry="3.2" transform="rotate(30 138 20)" />
        <ellipse cx="70" cy="48" rx="6" ry="2.8" transform="rotate(-10 70 48)" />
        <ellipse cx="150" cy="48" rx="6" ry="2.8" transform="rotate(10 150 48)" />
      </g>
    </svg>
  )
}
