import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'juristiq_icon.jpg', 'juristiq-192.png', 'juristiq-512.png'],
      manifest: {
        name: 'JuristiQ',
        short_name: 'JuristiQ',
        description: 'Legal case and client management',
        theme_color: '#0f172a',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          {
            src: '/juristiq-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/juristiq-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        navigateFallback: '/index.html'
      }
    })
  ],
  server: {
    allowedHosts: ['positive-liberal-treefrog.ngrok-free.app','personally-allowing-lacewing.ngrok-free.app','one-famous-sculpin.ngrok-free.app'],
    historyApiFallback: true 
  },

})
