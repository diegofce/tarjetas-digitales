import { mediaConfig } from '../../config/media.config'

/**
 * Fondo de la escena de apertura: imagen real del santuario
 * (`mediaConfig.churchPhotoSrc`), cubriendo todo el `viewBox` (y por lo
 * tanto toda la pantalla) como lo haría `object-fit: cover` en HTML
 * (`preserveAspectRatio="xMidYMid slice"`). No hay ningún fondo de color
 * detrás: la imagen ocupa el 100% del lienzo.
 *
 * Mientras `churchPhotoIsPlaceholder` sea `true` se aplica un leve
 * desenfoque para disimular una imagen de baja resolución; con la foto
 * real actual queda en `false`, por lo que se muestra nítida.
 */
export function ChurchScene() {
  const { churchPhotoSrc, churchPhotoIsPlaceholder } = mediaConfig

  return (
    <g data-testid="church-scene">
      <defs>
        <filter id="church-photo-softening" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={churchPhotoIsPlaceholder ? 1.1 : 0} />
        </filter>
        <linearGradient id="church-photo-overlay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-text-primary)" stopOpacity="0.15" />
          <stop offset="55%" stopColor="var(--color-champagne)" stopOpacity="0.05" />
          <stop offset="100%" stopColor="var(--color-text-primary)" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <image
        href={churchPhotoSrc}
        x="0"
        y="0"
        width="500"
        height="750"
        preserveAspectRatio="xMidYMid slice"
        filter="url(#church-photo-softening)"
      />
      <rect x="0" y="0" width="500" height="750" fill="url(#church-photo-overlay)" />
    </g>
  )
}
