export type FlourishCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

export interface CornerFlourishProps {
  corner: FlourishCorner
  className?: string
}

const ROTATION_BY_CORNER: Record<FlourishCorner, number> = {
  'top-left': 0,
  'top-right': 90,
  'bottom-right': 180,
  'bottom-left': 270,
}

/**
 * Pequeño motivo floral ornamental para la esquina de una sección
 * (inspirado en el papel de las invitaciones finas). Una sola forma se
 * reutiliza y se rota 0/90/180/270° según la esquina, evitando dibujar
 * cuatro variantes a mano.
 */
export function CornerFlourish({ corner, className }: CornerFlourishProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      width="48"
      height="48"
      role="presentation"
      aria-hidden="true"
      style={{ transform: `rotate(${ROTATION_BY_CORNER[corner]}deg)` }}
    >
      <path
        d="M2 2 C20 2 24 10 24 22 C24 10 30 4 40 6"
        fill="none"
        stroke="var(--color-soft-gold)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M2 2 C2 20 10 24 22 24 C10 24 4 30 6 40"
        fill="none"
        stroke="var(--color-soft-gold)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="24" cy="24" r="2.6" fill="var(--color-soft-gold)" opacity="0.6" />
      <circle cx="10" cy="9" r="1.4" fill="var(--color-dusty-rose)" opacity="0.6" />
      <circle cx="9" cy="10" r="1.4" fill="var(--color-dusty-rose)" opacity="0.6" />
    </svg>
  )
}
