import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  worker: { format: 'es' },
  // three.js rarely changes, so it gets a file of its own that stays cached between deploys.
  // It is one library of about 540 kB (133 kB compressed), loaded late and only for the 3D scene.
  build: { chunkSizeWarningLimit: 560, rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'three', test: /node_modules[\\/]three[\\/]/ }] } } } },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
