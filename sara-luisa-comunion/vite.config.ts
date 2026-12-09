import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages publica los "project sites" bajo `/<nombre-del-repositorio>/`.
  // Ajusta este valor si el repositorio real tiene un nombre distinto a
  // "sara-luisa-comunion" (ver docs/DEPLOYMENT.md).
  base: process.env.NODE_ENV === 'production' ? '/diegofce/tarjetas-digitales/' : '/',
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
})
