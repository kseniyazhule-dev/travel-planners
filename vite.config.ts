import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Относительные пути работают и в корне домена, и в GitHub Pages проекта.
  base: './'
})
