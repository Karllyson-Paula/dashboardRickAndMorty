import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuracao basica do Vite
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
