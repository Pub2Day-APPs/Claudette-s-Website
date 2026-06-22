// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The live domain. Used for canonical URLs, Open Graph tags, and sitemap.
export default defineConfig({
  site: 'https://claudettesabbag.com',
  integrations: [sitemap()],
  // Astro ships zero JS by default — keep it that way for fast Core Web Vitals.
});
