import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// user site (gg-dever.github.io) is served from the domain root
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: { outDir: 'dist', emptyOutDir: true },
});
