import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      
      manifest: {
        name: 'TareaFácil',
        short_name: 'TareaFácil',
        description: 'Organiza tus tareas y controla tu tiempo sin complicarte',
        theme_color: '#7c5cff',
        background_color: '#f3f1fb',
        display: 'standalone', 

        start_url: '/',
        scope: '/',

        icons: [
          {
            src: 'pwa-192x192.png', 
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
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
  ]
})