import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Dev proxy: forwards /api requests to the Vercel dev server.
    // Run `vercel dev` in a separate terminal first, then `npm run dev`.
    // In production on Vercel, /api is served by serverless functions directly.
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})

