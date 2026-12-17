import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
    cors: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
    cors: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'framer-motion'],
          katex: ['katex'],
          'data-stem': ['./src/data/math1.ts', './src/data/physics.ts', './src/data/beee.ts'],
          'data-cs-hum': ['./src/data/cfet.ts', './src/data/uhv.ts'],
          'data-labs': ['./src/data/labs/physicsLab.ts', './src/data/labs/beeeLab.ts', './src/data/labs/ppsLab.ts'],
        },
      },
    },
  },
})
