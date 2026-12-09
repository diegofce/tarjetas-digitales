/**
 * Configuración de tiempos y comportamiento de la secuencia cinematográfica
 * (ángel + iglesia + apertura de puertas). Centralizar estos valores permite
 * ajustar el ritmo de la animación sin tocar la lógica de los componentes.
 */
export const animationConfig = {
  /** Duración total aproximada de la secuencia, en segundos. */
  totalSequenceDuration: 8,
  angel: {
    /** Segundos que tarda el ángel en aparecer. */
    appearDuration: 1.2,
    /** Segundos del vuelo con trayectoria curva hacia el centro de las puertas. */
    flightDuration: 3,
    /** Cantidad de partículas de rastro generadas durante el vuelo. */
    trailParticleCount: 18,
  },
  arrival: {
    /** Segundos del pequeño destello de impacto (estrella) al llegar a la puerta. */
    sparkleDuration: 0.6,
    /** Segundos del destello de pantalla completa que sirve de corte hacia la revelación ("flash cut"). */
    flashDuration: 0.5,
  },
  reveal: {
    /** Segundos en que se desvanece la escena (fotografía del santuario) tras el destello. */
    transitionDuration: 0.6,
    /** Segundos que el título permanece visible antes de continuar automáticamente a la invitación. */
    autoAdvanceDelay: 2.6,
  },
  /** Permite a un usuario con "reduce motion" saltar la cinemática manualmente. */
  allowSkip: true,
} as const
