import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      '/museum-api': {
        target: 'https://api.artic.edu',
        changeOrigin: true,
        secure: true,
        rewrite: (path) =>
          path.replace(/^\/museum-api/, ''),
      },
    },
  },
})
