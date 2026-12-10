// vite.config.js
// Vite's configuration file. It tells Vite:
// 1. To use the React plugin so it can compile .tsx files
// 2. Where the project root is (the client/ folder)
// 3. To proxy any /api requests to Express during development,
//    so the frontend and backend can talk to each other

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  root: './client',
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
});