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
 *
 * IMPORTANTE sobre rutas y GitHub Pages: estas rutas son cadenas de texto
 * comunes, no imports de módulo, así que Vite no las reescribe durante el
 * build. Si se escriben como `/imagenes/...` (con "/" inicial), en
 * producción apuntan a la raíz del dominio (`https://usuario.github.io/`)
 * en vez de a la subcarpeta del repositorio
 * (`https://usuario.github.io/sara-luisa-comunion/`), configurada en
 * `vite.config.ts` como `base`. Por eso toda ruta se construye con
 * `withBasePath`, que antepone `import.meta.env.BASE_URL` (ya termina en
 * "/"; `withBasePath` evita la doble barra resultante).
 */

/**
 * Antepone la base pública de la app (`import.meta.env.BASE_URL`) a una
 * ruta relativa dentro de `public/`. En desarrollo `BASE_URL` es `/`; en
 * la build de producción para GitHub Pages es `/sara-luisa-comunion/`
 * (ver `vite.config.ts`). Sin este prefijo, las imágenes y el audio se
 * ven "rotos" en GitHub Pages porque el navegador los busca en la raíz
 * del dominio en vez de en la subcarpeta del repositorio.
 */
function withBasePath(relativePath: string): string {
  const base = import.meta.env.BASE_URL
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const normalizedRelative = relativePath.replace(/^\/+/, '')
  return `${normalizedBase}${normalizedRelative}`
}

export const mediaConfig = {
  /**
   * Ilustración del ángel (PNG con transparencia, 360×360). Se usa tal
   * cual: es una ilustración de buena calidad, no un recurso provisional.
   */
  angelImageSrc: withBasePath('imagenes/angel.png'),

  /**
   * Imagen de fondo de la escena de apertura: el santuario de Las Lajas,
   * provista por la familia (831×1248, buena resolución). Cubre toda la
   * pantalla (`object-fit`/`preserveAspectRatio` tipo "cover"), sin fondo
   * de color detrás. `churchPhotoIsPlaceholder: false` porque ya no es el
   * clipart genérico de baja resolución usado antes.
   */
  churchPhotoSrc: withBasePath('imagenes/foto-las-lajas.jpeg'),
  churchPhotoIsPlaceholder: false,

  /**
   * Fotografía real de Sara y Luisa (JPEG, 1254×1254). Se muestra tal
   * cual, sin deformar ni alterar: solo recortes mediante `object-fit`.
   */
  couplePhotoSrc: withBasePath('imagenes/foto-sara-y-luisa.jpeg'),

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
  musicSrc: withBasePath('musica/una-cancion-para-la-comunion.mp3'),
  musicCredit: '"Una Canción para la Comunión" — Jorge Luis Bohórquez, © 2017 Borkis Music Entertainment',
} as const
