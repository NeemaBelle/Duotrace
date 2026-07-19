import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { cloudflare } from "@cloudflare/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), cloudflare()],
  server: {
    port: Number(process.env.PORT) || 5173,
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});