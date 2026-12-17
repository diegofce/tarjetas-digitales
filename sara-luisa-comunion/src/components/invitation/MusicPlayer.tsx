import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import type { BackgroundMusicController } from '../../hooks/useBackgroundMusic'
import { mediaConfig } from '../../config/media.config'
import styles from './MusicPlayer.module.css'

export interface MusicPlayerProps {
  music: BackgroundMusicController
}

/**
 * Widget flotante de la música de fondo. Es puramente presentacional: el
 * elemento `<audio>` y su estado viven en `useBackgroundMusic` (compartido
 * con el gesto "Toca para comenzar" de la portada, que dispara la
 * reproducción automática la primera vez). Aquí solo se ofrece
 * reproducir/pausar, silenciar y ajustar el volumen manualmente.
 */
export function MusicPlayer({ music }: MusicPlayerProps) {
  const { audioRef, availability, isPlaying, volume, isMuted, togglePlayback, toggleMute, setVolume, onError, onPlay, onPause } = music
  const isDisabled = availability !== 'available'

  return (
    <div className={styles.player} role="group" aria-label="Reproductor de música ambiental">
      <span className={styles.icon} aria-hidden="true">
        <Music size={16} />
      </span>

      <button
        type="button"
        className={styles.toggle}
        onClick={togglePlayback}
        disabled={isDisabled}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
      </button>

      <button
        type="button"
        className={styles.muteButton}
        onClick={toggleMute}
        disabled={isDisabled}
        aria-pressed={isMuted}
        aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
      >
        {isMuted || volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
      </button>
      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={isMuted ? 0 : volume}
        disabled={isDisabled}
        onChange={(event) => setVolume(Number(event.target.value))}
        aria-label="Volumen de la música"
        className={styles.volumeSlider}
      />

      <span className={styles.status}>
        {availability === 'checking' && 'Cargando música…'}
        {availability === 'unavailable' && 'Música aún no disponible'}
        {availability === 'available' && 'Una Canción para la Comunión'}
      </span>

      {/* Se renderiza siempre (no solo cuando `availability === 'available'`):
          si quedara condicionado, el primer clic en "Toca para comenzar"
          podría ocurrir antes de que la verificación HEAD termine, y
          `audioRef.current` sería `null` justo cuando se intenta reproducir
          automáticamente. `preload="auto"` además adelanta la descarga
          para que esa primera reproducción sea instantánea. */}
      <audio ref={audioRef} src={mediaConfig.musicSrc} loop preload="auto" onError={onError} onPlay={onPlay} onPause={onPause} />
    </div>
  )
}
