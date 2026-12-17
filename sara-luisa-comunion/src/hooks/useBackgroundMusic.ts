import { useEffect, useRef, useState } from 'react'
import { mediaConfig } from '../config/media.config'

export type MusicAvailability = 'checking' | 'available' | 'unavailable'

/**
 * Encapsula el elemento `<audio>` de la música de fondo y su estado, para
 * que tanto el gesto inicial de la portada ("Toca para comenzar", que
 * dispara `play()`) como el widget flotante (`MusicPlayer`, que ofrece
 * pausar/reanudar/silenciar/volumen) compartan la misma instancia.
 *
 * El volumen por defecto es bajo (`DEFAULT_VOLUME`): la música acompaña
 * de fondo, no debe competir con la narración visual de la apertura.
 *
 * Antes de asignar el `src` se verifica con un `HEAD` que el archivo
 * exista y tenga un `Content-Type` de audio real (algunos servidores,
 * como el fallback SPA de Vite en desarrollo, responden 200 con
 * `text/html` para rutas inexistentes).
 */
const DEFAULT_VOLUME = 0.2

export function useBackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [availability, setAvailability] = useState<MusicAvailability>('checking')
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(DEFAULT_VOLUME)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    let cancelled = false

    fetch(mediaConfig.musicSrc, { method: 'HEAD' })
      .then((response) => {
        const contentType = response.headers.get('content-type') ?? ''
        const isRealAudioFile = response.ok && contentType.startsWith('audio')
        if (!cancelled) setAvailability(isRealAudioFile ? 'available' : 'unavailable')
      })
      .catch(() => {
        if (!cancelled) setAvailability('unavailable')
      })

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = isMuted ? 0 : volume
  }, [volume, isMuted])

  useEffect(() => {
    const pauseOnHide = () => {
      if (document.hidden) audioRef.current?.pause()
    }
    const pauseOnPageHide = () => audioRef.current?.pause()

    document.addEventListener('visibilitychange', pauseOnHide)
    window.addEventListener('pagehide', pauseOnPageHide)
    return () => {
      document.removeEventListener('visibilitychange', pauseOnHide)
      window.removeEventListener('pagehide', pauseOnPageHide)
    }
  }, [])

  const play = () => {
    const audio = audioRef.current
    if (!audio || document.hidden) return

    audio
      .play()
      .catch(() => {
        // Puede ser rechazada si el navegador no reconoce el gesto como
        // válido; el usuario puede reintentar desde el widget flotante.
        setIsPlaying(false)
      })
  }

  const pause = () => {
    audioRef.current?.pause()
    setIsPlaying(false)
  }

  const togglePlayback = () => (isPlaying ? pause() : play())
  const toggleMute = () => setIsMuted((current) => !current)

  const handleVolumeChange = (nextVolume: number) => {
    setVolume(nextVolume)
    if (nextVolume > 0 && isMuted) setIsMuted(false)
  }

  const handleError = () => {
    setAvailability('unavailable')
    setIsPlaying(false)
  }

  const handlePlay = () => {
    if (document.hidden) {
      audioRef.current?.pause()
      return
    }
    setIsPlaying(true)
  }

  return {
    audioRef,
    availability,
    isPlaying,
    volume,
    isMuted,
    play,
    pause,
    togglePlayback,
    toggleMute,
    setVolume: handleVolumeChange,
    onError: handleError,
    onPlay: handlePlay,
    onPause: () => setIsPlaying(false),
  }
}

export type BackgroundMusicController = ReturnType<typeof useBackgroundMusic>
