import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Alle verzoeken naar /api stuurt Vite door naar de ASP.NET Core-API.
    // Voor de browser is alles dan één adres (localhost:5173),
    // dus de Identity-cookie werkt zonder CORS-instellingen.
    proxy: {
      '/api': {
        target: 'http://localhost:5225',
        changeOrigin: true,
      },
    },
  },
})