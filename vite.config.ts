import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    include: ['recharts', 'decimal.js', 'd3-scale', 'd3-shape', 'd3-array', 'd3-time-format']
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
      include: [/node_modules\/recharts/, /node_modules\/d3-*/]
    }
  },
  server: {
    port: 5173,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        rewrite: (path) => path
      }
    }
  }
})
