import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Caminho relativo: o build funciona em qualquer subpasta, inclusive no GitHub Pages.
  base: './',
  plugins: [react()],
});
