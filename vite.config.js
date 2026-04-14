import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
    plugins: [react(), tailwindcss()],
    optimizeDeps: {
        include: ['recharts', 'decimal.js', 'd3-scale', 'd3-shape', 'd3-array', 'd3-time-format', 'd3-color', 'd3-path', 'd3-interpolate', 'd3-format']
    },
    build: {
        commonjsOptions: {
            transformMixedEsModules: true,
            include: [/node_modules\/recharts/, /node_modules\/d3-*/, /node_modules\/decimal.js/]
        },
        rollupOptions: {
            output: {
                manualChunks: (id) => {
                    if (id.indexOf('recharts') !== -1)
                        return 'recharts';
                    if (id.indexOf('d3-') !== -1)
                        return 'd3';
                }
            }
        }
    },
    ssr: {
        noExternal: ['recharts']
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
});
