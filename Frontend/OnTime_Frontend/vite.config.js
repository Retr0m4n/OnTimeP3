import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5174,
    strictPort: true,
    proxy: {
      '/employee': 'http://localhost:8080',
      '/time-registrations': 'http://localhost:8080',
    },
  },
})