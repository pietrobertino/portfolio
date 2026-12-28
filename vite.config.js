import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import Sitemap from 'vite-plugin-sitemap'

export default defineConfig({
  plugins: [
    react(),
    Sitemap({
      exclude: ['/'],
      hostname: 'https://www.pietrobertino.dev',
      dynamicRoutes: [
        '/it',
        '/en',
        '/it/projects',
        '/en/projects',
        '/it/about',
        '/en/about'
      ]
    })
  ]
})