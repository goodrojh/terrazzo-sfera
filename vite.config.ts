import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages: сайт живёт по адресу https://<user>.github.io/terrazzo-sfera/
export default defineConfig({
  base: '/terrazzo-sfera/',
  plugins: [react()],
})
