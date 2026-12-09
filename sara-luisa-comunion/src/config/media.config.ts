/**
 * Configuración centralizada de recursos multimedia (fotografías e
 * ilustraciones reales, música). Esta es la ÚNICA fuente de verdad para
 * estas rutas: ningún componente debe escribir una ruta a `/imagenes` o
 * `/musica` de forma literal.
 *
 * Para reutilizar este proyecto como plantilla con un nuevo cliente, basta
 * con reemplazar los archivos en `public/imagenes` y `public/musica` por
 * los del nuevo evento y actualizar las rutas/créditos de este archivo
 * (ver `docs/TEMPLATE_REUSE.md`).
 */
export const mediaConfig = {
  /**
   * Ilustración del ángel (PNG con transparencia, 360×360). Se usa tal
   * cual: es una ilustración de buena calidad, no un recurso provisional.
   */
  angelImageSrc: '/imagenes/angel.png',

  /**
   * Imagen de fondo de la escena de apertura: el santuario de Las Lajas,
   * provista por la familia (831×1248, buena resolución). Cubre toda la
   * pantalla (`object-fit`/`preserveAspectRatio` tipo "cover"), sin fondo
   * de color detrás. `churchPhotoIsPlaceholder: false` porque ya no es el
   * clipart genérico de baja resolución usado antes.
   */
  churchPhotoSrc: '/imagenes/foto-las-lajas.jpeg',
  churchPhotoIsPlaceholder: false,

  /**
   * Fotografía real de Sara y Luisa (JPEG, 1254×1254). Se muestra tal
   * cual, sin deformar ni alterar: solo recortes mediante `object-fit`.
   */
  couplePhotoSrc: '/imagenes/foto-sara-y-luisa.jpeg',

  /**
   * Música de fondo. Advertencia de licencia: este archivo concreto
   * ("Una Canción para la Comunión", © 2017 Borkis Music Entertainment,
   * Jorge Luis Bohórquez) es una canción comercial con autor y copyright
   * explícitos, no un instrumental genérico. La familia confirmó que la
   * usa para esta invitación personal/no comercial. Si este proyecto se
   * reutiliza como plantilla para otro cliente, este archivo DEBE
   * reemplazarse por una pista con licencia propia (ver
   * `docs/TEMPLATE_REUSE.md`).
   */
  musicSrc: '/musica/una-cancion-para-la-comunion.mp3',
  musicCredit: '"Una Canción para la Comunión" — Jorge Luis Bohórquez, © 2017 Borkis Music Entertainment',
} as const
