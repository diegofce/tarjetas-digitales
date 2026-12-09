export interface GoldenParticlesProps {
  count: number
  /** Permite a `AngelSequence` recolectar la referencia de cada partícula para animarla. */
  registerParticle: (index: number, element: SVGCircleElement | null) => void
}

/**
 * Partículas luminosas usadas como rastro del vuelo del ángel.
 * Se renderizan ocultas (`opacity: 0`); `AngelSequence` las anima a lo
 * largo de la misma trayectoria del ángel, con un pequeño retraso
 * escalonado, para simular una estela dorada.
 */
export function GoldenParticles({ count, registerParticle }: GoldenParticlesProps) {
  return (
    <g data-testid="golden-particles">
      {Array.from({ length: count }, (_, index) => (
        <circle
          key={index}
          ref={(element) => registerParticle(index, element)}
          r={2.2}
          fill="var(--color-soft-gold-light)"
          opacity={0}
        />
      ))}
    </g>
  )
}
