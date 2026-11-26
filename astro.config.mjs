import { defineConfig } from 'astro/config';

// Domaine du site (URL canonique et Open Graph). À remplacer par le vrai domaine une fois acheté.
export default defineConfig({
  site: 'https://cg-technology.vercel.app',
  build: { inlineStylesheets: 'always' },
});
