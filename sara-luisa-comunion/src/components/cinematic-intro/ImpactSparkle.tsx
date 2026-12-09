import type { RefObject } from 'react'

export interface ImpactSparkleProps {
  groupRef: RefObject<SVGGElement | null>
}

/**
 * Pequeño destello SVG (forma de estrella de 4 puntas) que marca el
 * instante exacto en que el ángel llega a la puerta, justo antes del
 * destello de pantalla completa. Sustituye a las hojas de puerta
 * dibujadas (se quitaron por quedar desalineadas con la fotografía real
 * del santuario, que ya muestra sus propias puertas).
 */
export function ImpactSparkle({ groupRef }: ImpactSparkleProps) {
  return (
    <g ref={groupRef} data-testid="impact-sparkle" opacity={0} transform="translate(249 540)">
      <path
        d="M0 -20 L5.5 -5.5 L20 0 L5.5 5.5 L0 20 L-5.5 5.5 L-20 0 L-5.5 -5.5 Z"
        fill="var(--color-soft-gold-light)"
      />
      <path
        d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3 Z"
        fill="var(--color-white-glow)"
      />
    </g>
  )
}
