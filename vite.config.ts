import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relatif agar build bisa disajikan di GitHub Pages (/Sistem-Pembelajaran-SD/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
