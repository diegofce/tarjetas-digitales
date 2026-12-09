# Despliegue

## Antes de publicar

1. Confirma el **nombre real del repositorio en GitHub**. Si no es exactamente `sara-luisa-comunion`, actualiza la propiedad `base` en [`vite.config.ts`](../vite.config.ts):

   ```ts
   base: process.env.NODE_ENV === 'production' ? '/<nombre-real-del-repo>/' : '/',
   ```

   Esto es necesario porque GitHub Pages publica los *project sites* bajo `https://<usuario>.github.io/<repositorio>/`, y todos los assets (JS, CSS, fuentes) deben resolverse con ese prefijo.

2. Agrega el archivo de música real en `public/audio/piano-instrumental.mp3` si ya lo tienes (ver Fase 2 / `MusicPlayer`). Si no lo agregas, el reproductor seguirá funcionando mostrando "Música aún no disponible": no es necesario para publicar.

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
