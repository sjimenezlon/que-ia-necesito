import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Allow browsers to cache the editorial catalog separately from the application.
  build: {
    rollupOptions: {
      output: {
        manualChunks: { catalog: ['./src/data/tools.json'] },
      },
    },
  },
  plugins: [react(), tailwindcss()],
})
