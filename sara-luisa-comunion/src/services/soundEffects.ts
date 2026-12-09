/**
 * Efectos de sonido sintetizados con la Web Audio API.
 *
 * No existen archivos de audio para estos efectos (aleteo, campanillas,
 * destello, apertura de puertas); en vez de inventar rutas a recursos que
 * no existen, se generan en tiempo real con osciladores y una envolvente
 * de ganancia. Esto cumple el requisito de "recursos de audio ligeros" sin
 * cargar ningún archivo.
 *
 * Restricción del navegador (y de la especificación del proyecto): ningún
 * sonido puede reproducirse antes de una interacción del usuario. Por eso
 * el `AudioContext` solo se crea después del primer gesto (clic/tecla) en
 * la página; antes de eso, todas las funciones de reproducción son no-op.
 */

let audioContext: AudioContext | null = null
let isUnlockedByUserGesture = false

function markUnlocked() {
  isUnlockedByUserGesture = true
  window.removeEventListener('pointerdown', markUnlocked)
  window.removeEventListener('keydown', markUnlocked)
}

if (typeof window !== 'undefined') {
  window.addEventListener('pointerdown', markUnlocked, { once: true })
  window.addEventListener('keydown', markUnlocked, { once: true })
}

/** Obtiene (o crea de forma perezosa) el `AudioContext`, o `null` si aún no hay interacción del usuario. */
function getAudioContext(): AudioContext | null {
  if (!isUnlockedByUserGesture || typeof window === 'undefined') return null

  if (!audioContext) {
    const AudioContextCtor = window.AudioContext
    if (!AudioContextCtor) return null
    audioContext = new AudioContextCtor()
  }

  if (audioContext.state === 'suspended') {
    void audioContext.resume()
  }

  return audioContext
}

interface ToneOptions {
  /** Frecuencia inicial en Hz. */
  startFrequency: number
  /** Frecuencia final en Hz (permite un pequeño glissando). */
  endFrequency?: number
  /** Duración total del tono, en segundos. */
  duration: number
  /** Forma de onda del oscilador. */
  type?: OscillatorType
  /** Ganancia máxima (volumen moderado por defecto). */
  peakGain?: number
}

/** Reproduce un tono corto con una envolvente suave (ataque rápido, caída exponencial) para evitar clics audibles. */
function playTone({ startFrequency, endFrequency, duration, type = 'sine', peakGain = 0.08 }: ToneOptions): void {
  const context = getAudioContext()
  if (!context) return

  const oscillator = context.createOscillator()
  const gainNode = context.createGain()

  oscillator.type = type
  oscillator.frequency.setValueAtTime(startFrequency, context.currentTime)
  if (endFrequency) {
    oscillator.frequency.linearRampToValueAtTime(endFrequency, context.currentTime + duration)
  }

  gainNode.gain.setValueAtTime(0, context.currentTime)
  gainNode.gain.linearRampToValueAtTime(peakGain, context.currentTime + 0.02)
  gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration)

  oscillator.connect(gainNode)
  gainNode.connect(context.destination)

  oscillator.start(context.currentTime)
  oscillator.stop(context.currentTime + duration + 0.02)
}

/** Aleteo sutil del ángel: una serie breve de pulsos suaves. */
export function playWingFlutterSound(): void {
  const context = getAudioContext()
  if (!context) return
  ;[0, 0.09, 0.18].forEach((delay) => {
    window.setTimeout(() => playTone({ startFrequency: 480, endFrequency: 360, duration: 0.09, type: 'triangle', peakGain: 0.05 }), delay * 1000)
  })
}

/** Campanillas suaves al iniciar el vuelo. */
export function playChimeSound(): void {
  ;[880, 1108, 1318].forEach((frequency, index) => {
    window.setTimeout(() => playTone({ startFrequency: frequency, duration: 0.5, type: 'sine', peakGain: 0.06 }), index * 90)
  })
}

/** Destello mágico, justo antes de la apertura de las puertas. */
export function playSparkleSound(): void {
  playTone({ startFrequency: 600, endFrequency: 1800, duration: 0.35, type: 'sine', peakGain: 0.07 })
}

/** Apertura de puertas: un tono grave y cálido, sincronizado con el colapso de las hojas. */
export function playDoorOpenSound(): void {
  playTone({ startFrequency: 140, endFrequency: 90, duration: 0.9, type: 'sine', peakGain: 0.09 })
}
