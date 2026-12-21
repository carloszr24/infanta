import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { seoStatic } from './scripts/vite-seo.ts'

export default defineConfig({
  plugins: [react(), tailwindcss(), seoStatic()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
