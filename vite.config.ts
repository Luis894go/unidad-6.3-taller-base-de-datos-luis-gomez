import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Para que funcione bien servido por Nginx desde /
  base: '/',
})
