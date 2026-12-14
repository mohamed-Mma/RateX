import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' => every asset URL is relative, so the build works on
// https://<user>.github.io/RateX/ (or any sub-path / custom domain) with no changes.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          recharts: ['recharts'],
        },
      },
    },
  },
});
