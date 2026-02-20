// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
// import cloudflare from '@astrojs/cloudflare';
import path from 'node:path';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // adapter: cloudflare(),
  integrations: [react(), tailwind()],
  
  // Build optimizations
  build: {
    // Inline styles threshold
    inlineStylesheets: 'never', // Keep CSS separate for caching
  },
  
  // Vite optimizations
  vite: {
    build: {
      // CSS code splitting
      cssCodeSplit: true,
      // Minify CSS and JS
      minify: 'esbuild',
    },
    resolve: {
      alias: {
        '@': path.resolve('./src'),
      },
    },
    // ssr: {
    //   noExternal: ['react', 'react-dom'],
    // },
  },
});
