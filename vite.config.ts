import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// O backend roda separado (portfolio.ia, Django).
// Origens liberadas no Django por padrão: localhost:5173 e 127.0.0.1:5173.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Escuta em IPv4 e IPv6: localhost:5173 e 127.0.0.1:5173 respondem.
    host: true,
    port: 5173,
    strictPort: true,
  },
})
