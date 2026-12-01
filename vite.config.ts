import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths so the built site works from any subpath (e.g.
  // GitHub Pages serving a project site at /<repo>/ instead of the domain root).
  base: './',
  build: {
    outDir: 'docs',
  },
});
