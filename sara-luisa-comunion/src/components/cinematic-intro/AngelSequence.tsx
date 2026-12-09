import { useRef, useState } from 'react'
import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useGSAP } from '@gsap/react'
import { animationConfig } from '../../config/animation.config'
import { ChurchScene } from './ChurchScene'
import { ImpactSparkle } from './ImpactSparkle'
import { AngelCharacter } from './AngelCharacter'
import { GoldenParticles } from './GoldenParticles'
import { playChimeSound, playDoorOpenSound, playSparkleSound, playWingFlutterSound } from '../../services/soundEffects'
import styles from './AngelSequence.module.css'

gsap.registerPlugin(MotionPathPlugin)

/**
 * Trayectoria curva (bezier) que recorre el ángel, calibrada sobre el
 * `viewBox` de 500×750 para llegar al arco central de la fotografía real
 * del santuario (las puertas reales de la fotografía, alrededor de
 * x=250, y≈517-622 — ya no se dibuja ninguna puerta encima: se quitaron
 * por quedar desalineadas con la imagen en distintos tamaños de pantalla).
 */
const FLIGHT_PATH = 'M70,710 C40,460 170,300 248,555'

export interface AngelSequenceProps {
  /** Se invoca cuando la coreografía (o su omisión) termina y debe mostrarse el título. */
  onSequenceComplete: () => void
  /** Se invoca en el gesto de "Toca para comenzar" (único clic que arranca todo, incluida la música). */
  onStart?: () => void
}

/**
 * Orquesta la secuencia cinematográfica completa, a pantalla completa:
 * aparición del ángel, vuelo con rastro de partículas, un pequeño
 * destello de impacto al llegar a la puerta y un destello de pantalla
 * completa que sirve de corte hacia la revelación del título.
 *
 * La lógica de animación vive aquí, desacoplada de los componentes
 * visuales (`ChurchScene`, `AngelCharacter`, `GoldenParticles`,
 * `ImpactSparkle`), que solo exponen referencias a sus elementos.
 *
 * Respeta `prefers-reduced-motion`: si el usuario lo solicita, la
 * secuencia se omite de inmediato y se llama a `onSequenceComplete`.
 *
 * Un único gesto del usuario ("Toca para comenzar") arranca la
 * coreografía, desbloquea los efectos de sonido y (vía `onStart`) la
 * música de fondo — los navegadores exigen una interacción real para
 * permitir audio, así que todo se encadena a ese mismo clic.
 */
export function AngelSequence({ onSequenceComplete, onStart }: AngelSequenceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const flashRef = useRef<HTMLDivElement | null>(null)
  const angelGroupRef = useRef<SVGGElement | null>(null)
  const sparkleGroupRef = useRef<SVGGElement | null>(null)
  const particleRefs = useRef<Array<SVGCircleElement | null>>([])
  const [hasStarted, setHasStarted] = useState(false)

  const registerParticle = (index: number, element: SVGCircleElement | null) => {
    particleRefs.current[index] = element
  }

  const { contextSafe } = useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReducedMotion) {
        onSequenceComplete()
        return
      }

      if (!hasStarted) return

      const { angel, arrival, reveal } = animationConfig

      gsap.set(angelGroupRef.current, { x: 70, y: 710, scale: 0.5, opacity: 0, transformOrigin: 'center' })

      // El ángel es una ilustración PNG aplanada (sin alas como capas
      // independientes), así que el "aleteo" se simula con un balanceo
      // sutil de escala/rotación sobre la imagen completa.
      const flutter = gsap.to(angelGroupRef.current, {
        rotate: 6,
        scaleY: 1.05,
        duration: 0.22,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        transformOrigin: 'center',
      })

      const timeline = gsap.timeline({
        onComplete: onSequenceComplete,
      })

      // Escena B: aparición progresiva del ángel.
      timeline.to(angelGroupRef.current, {
        opacity: 1,
        scale: 1,
        duration: angel.appearDuration,
        ease: 'back.out(1.4)',
      })
      timeline.call(() => playWingFlutterSound(), undefined, 0)

      // Vuelo con trayectoria curva. `autoRotate` hace que el ángel se
      // incline siguiendo la curva, produciendo un giro natural.
      timeline.addLabel('flight', '-=0.2')
      timeline.call(() => playChimeSound(), undefined, 'flight')
      timeline.to(
        angelGroupRef.current,
        {
          motionPath: { path: FLIGHT_PATH, autoRotate: true },
          duration: angel.flightDuration,
          ease: 'power1.inOut',
        },
        'flight',
      )

      // Rastro de partículas luminosas: cada una recorre la misma
      // trayectoria con un pequeño retraso y se desvanece al terminar.
      particleRefs.current.forEach((particle, index) => {
        if (!particle) return
        const delay = (index / Math.max(particleRefs.current.length, 1)) * angel.flightDuration * 0.85
        timeline.fromTo(
          particle,
          { opacity: 0, scale: 0.4 },
          {
            motionPath: { path: FLIGHT_PATH, autoRotate: false },
            duration: angel.flightDuration * 0.4,
            opacity: 0.8,
            scale: 1,
            ease: 'power1.out',
          },
          `flight+=${delay}`,
        )
        timeline.to(particle, { opacity: 0, duration: 0.4, ease: 'power1.in' }, `flight+=${delay + angel.flightDuration * 0.4}`)
      })

      // Escena C: llegada a la puerta real de la fotografía → un pequeño
      // destello de impacto y, de inmediato, un destello de pantalla
      // completa que sirve de corte hacia la revelación del título.
      timeline.call(() => flutter.kill())
      timeline.addLabel('arrival')
      timeline.call(() => playSparkleSound(), undefined, 'arrival')
      timeline.call(() => playDoorOpenSound(), undefined, 'arrival+=0.05')

      timeline.fromTo(
        sparkleGroupRef.current,
        { opacity: 0, scale: 0.3, rotate: 0 },
        { opacity: 1, scale: 1.5, rotate: 25, duration: arrival.sparkleDuration * 0.55, ease: 'power2.out' },
        'arrival',
      )
      timeline.to(sparkleGroupRef.current, { opacity: 0, scale: 2, duration: arrival.sparkleDuration * 0.45, ease: 'power1.in' }, '>')

      timeline.fromTo(
        flashRef.current,
        { opacity: 0 },
        { opacity: 1, duration: arrival.flashDuration * 0.3, ease: 'power1.in' },
        'arrival+=0.15',
      )
      timeline.to(flashRef.current, { opacity: 0, duration: arrival.flashDuration * 0.7, ease: 'power1.out' }, '>-0.02')

      // Escena D: la escena (fotografía del santuario) se desvanece bajo
      // el destello; `AngelSequence` ya no se encarga del título (lo
      // muestra `CinematicCover`), solo deja limpio el lienzo.
      timeline.to(stageRef.current, { opacity: 0, duration: reveal.transitionDuration, ease: 'power1.in' }, 'arrival+=0.2')

      return () => {
        flutter.kill()
      }
    },
    { scope: containerRef, dependencies: [hasStarted] },
  )

  const handleStart = contextSafe(() => {
    setHasStarted(true)
    onStart?.()
  })

  const handleSkip = contextSafe(() => {
    gsap.globalTimeline.clear()
    onSequenceComplete()
  })

  return (
    <div className={styles.sceneContainer} ref={containerRef}>
      <div className={styles.stage} ref={stageRef}>
        <svg
          className={styles.scene}
          viewBox="0 0 500 750"
          preserveAspectRatio="xMidYMax slice"
          role="img"
          aria-label="Un ángel vuela hacia las puertas del santuario de Las Lajas"
        >
          <ChurchScene />
          <GoldenParticles count={animationConfig.angel.trailParticleCount} registerParticle={registerParticle} />
          <ImpactSparkle groupRef={sparkleGroupRef} />
          <AngelCharacter groupRef={angelGroupRef} />
        </svg>

        {!hasStarted ? (
          <button type="button" className={styles.startButton} onClick={handleStart}>
            <span className={styles.startButtonGlow} aria-hidden="true" />
            <svg className={styles.startButtonIcon} viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path
                d="M12 2 L14 9 L21 12 L14 15 L12 22 L10 15 L3 12 L10 9 Z"
                fill="currentColor"
              />
            </svg>
            <span>Toca para comenzar</span>
          </button>
        ) : null}

        {animationConfig.allowSkip ? (
          <button type="button" className={styles.skipButton} onClick={handleSkip}>
            Omitir animación
          </button>
        ) : null}
      </div>

      <div className={styles.flash} ref={flashRef} aria-hidden="true" />
    </div>
  )
}
