import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'

// La app se publica en https://jskkalvarezz-afk.github.io/Ajedrez/
export default defineConfig({
  base: './',
  plugins: [preact()],
  build: { target: 'es2020', assetsInlineLimit: 0 },
  test: { environment: 'node' },
} as any)
