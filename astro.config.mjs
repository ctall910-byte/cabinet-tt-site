import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// À REMPLACER : l'adresse réelle du site (utilisée pour le plan du site sitemap)
export default defineConfig({
  site: 'https://cabinet-tt.vercel.app',
  integrations: [sitemap()],
});
