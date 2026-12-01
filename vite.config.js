import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for the ResQ-AI demo dashboard.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
});
