import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  define: {
    // Fixed at build time, so the static HTML and the browser always agree.
    __BUILD_YEAR__: JSON.stringify(String(new Date().getFullYear())),
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2020',
    // Read by scripts/prerender.mjs to preload each page's own code.
    manifest: !isSsrBuild,
    copyPublicDir: !isSsrBuild,
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            // "v2" gave every file a new address after browsers had stored a
            // "not found" answer for some of the old ones.
            entryFileNames: 'assets/v2-[name]-[hash].js',
            chunkFileNames: 'assets/v2-[name]-[hash].js',
            assetFileNames: 'assets/v2-[name]-[hash][extname]',
            // React changes rarely; its own chunk stays cached across content
            // updates. Everything else follows the route and section splits.
            manualChunks(id) {
              return /node_modules\/(react|react-dom|scheduler|react-router|react-router-dom|@remix-run)\//.test(
                id.replace(/\\/g, '/'),
              )
                ? 'react'
                : undefined;
            },
          },
        },
  },
}));
