import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Dos páginas: el catálogo (raíz) y /imprimir (de donde sale el PDF).
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        imprimir: resolve(__dirname, 'imprimir/index.html'),
      },
    },
  },
});
