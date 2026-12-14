import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// base relatif agar build bisa disajikan di GitHub Pages (/Sistem-Pembelajaran-SD/).
export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      output: {
        // Bank soal dipisah dari kode aplikasi agar pembaruan kode tidak memaksa unduh ulang semua soal.
        codeSplitting: { groups: [{ name: 'soal', test: /[\\/]src[\\/]data[\\/]/ }] },
      },
    },
  },
  plugins: [
    react(),
    // PWA: bisa dipasang di HP/laptop dan dibuka tanpa internet. Semua berkas aplikasi
    // (termasuk halaman yang dimuat belakangan dan pustaka Firebase) disimpan saat kunjungan pertama.
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        id: './',
        name: 'Ayo Belajar! – Sistem Pembelajaran SD',
        short_name: 'Ayo Belajar!',
        description: 'Materi, latihan interaktif, bintang, dan rapor untuk siswa SD kelas 1–6.',
        lang: 'id',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'any',
        theme_color: '#f97316',
        background_color: '#fef9c3',
        categories: ['education', 'kids'],
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        // Bank soal besar: jangan sampai berkas data terlewat dari cache offline.
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
      },
    }),
  ],
})
