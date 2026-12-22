import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset URLs let the built site live at any path — GitHub Pages
  // project sites (https://xuanz54.github.io/skybound-odyssey/) included.
  base: './',
  server: { port: 5173, host: '0.0.0.0' },
  build: {
    // The static build is committed to docs/ and served by GitHub Pages.
    outDir: 'docs',
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 1800,
    sourcemap: false,
  },
});
