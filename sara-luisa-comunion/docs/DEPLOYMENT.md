# Despliegue

## Antes de publicar

1. Confirma el **nombre real del repositorio en GitHub**. Si no es exactamente `sara-luisa-comunion`, actualiza la propiedad `base` en [`vite.config.ts`](../vite.config.ts):

   ```ts
   base: process.env.NODE_ENV === 'production' ? '/<nombre-real-del-repo>/' : '/',
   ```

   Esto es necesario porque GitHub Pages publica los *project sites* bajo `https://<usuario>.github.io/<repositorio>/`, y todos los assets (JS, CSS, fuentes) deben resolverse con ese prefijo.

2. La música real ya está incluida en `public/musica/una-cancion-para-la-comunion.mp3` (ver la advertencia de licencia en `src/config/media.config.ts` y en el `README.md`); no hace falta agregar nada para publicar.

## Rutas de imágenes/música y el `base` de GitHub Pages (importante)

GitHub Pages publica los *project sites* bajo `https://<usuario>.github.io/<repositorio>/`, no en la raíz del dominio. Vite reescribe automáticamente las rutas de `index.html` y de los módulos importados (`import img from './foo.png'`) para anteponer ese prefijo, **pero no puede reescribir cadenas de texto comunes** como `'/imagenes/angel.png'` escritas a mano en el código: para Vite son solo texto, no una referencia a un archivo.

Por eso, en [`src/config/media.config.ts`](../src/config/media.config.ts) **todas** las rutas de `public/` se construyen con el helper `withBasePath(...)`, que antepone `import.meta.env.BASE_URL` (en producción, `/sara-luisa-comunion/`; en desarrollo, `/`). Si agregas una nueva imagen o pista de audio, usa siempre `withBasePath('imagenes/...')`/`withBasePath('musica/...')` — nunca una ruta literal con `/` inicial — o las imágenes se verán rotas en GitHub Pages (aunque funcionen perfectamente en `npm run dev`, donde `BASE_URL` es `/` y el error pasa desapercibido).

## Opción A — GitHub Pages con GitHub Actions (recomendado, incluido en este repo)

Ya existe el flujo [`/.github/workflows/deploy.yml`](../.github/workflows/deploy.yml), que en cada push a `main`:

1. Instala dependencias (`npm ci`).
2. Ejecuta las pruebas (`npm test`) — si fallan, no se publica.
3. Construye con `npm run build`.
4. Publica el contenido de `dist/` con `actions/deploy-pages`.

Para activarlo la primera vez:

1. En GitHub: **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
2. Haz push a `main` (o ejecuta el workflow manualmente desde la pestaña **Actions → Deploy a GitHub Pages → Run workflow**).
3. Verifica en la pestaña **Actions** que el job termine en verde y toma la URL publicada desde el resumen del job `deploy`.

> Esta guía describe cómo desplegar; no implica que ya se haya ejecutado un despliegue real desde este entorno de desarrollo. Verifica tú mismo el resultado en la pestaña **Actions** de tu repositorio tras el primer push.

## Opción B — Despliegue manual

```bash
npm run build
npx gh-pages -d dist   # requiere instalar gh-pages como devDependency, o sube dist/ manualmente a la rama gh-pages
```

## Generar y enviar los enlaces después de publicar

Una vez publicada la URL real, abre `https://<usuario>.github.io/<repositorio>/?admin=1`, pega esa misma URL en el campo "URL base de publicación" del panel y exporta/copia los enlaces definitivos (ver `docs/GUEST_MANAGEMENT.md`). Los enlaces generados antes de conocer la URL final no son válidos para compartir.
