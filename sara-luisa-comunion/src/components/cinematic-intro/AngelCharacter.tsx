import type { RefObject } from 'react'
import { mediaConfig } from '../../config/media.config'

export interface AngelCharacterProps {
  groupRef: RefObject<SVGGElement | null>
}

/**
 * Personaje del ángel: ilustración PNG real con transparencia
 * (`mediaConfig.angelImageSrc`, 360×360), no una figura dibujada con
 * formas geométricas primitivas. Al ser una imagen aplanada (no separada
 * por partes), `AngelSequence` anima el grupo completo (posición, escala,
 * rotación y un ligero "flutter" de balanceo) en vez de alas
 * independientes; ver `docs/ANIMATIONS.md` para el detalle.
 *
 * El filtro de resplandor dorado (`feDropShadow`) simula la "luz dorada
 * suave" pedida en la especificación sin necesitar una segunda imagen.
 */
export function AngelCharacter({ groupRef }: AngelCharacterProps) {
  return (
    <g ref={groupRef} data-testid="angel-character" opacity={0}>
      <defs>
        <filter id="angel-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="0" stdDeviation="2.2" floodColor="#f1cf84" floodOpacity="0.85" />
        </filter>
      </defs>
      <image
        href={mediaConfig.angelImageSrc}
        x="-25"
        y="-25"
        width="50"
        height="50"
        filter="url(#angel-glow)"
        preserveAspectRatio="xMidYMid meet"
      />
    </g>
  )
}
